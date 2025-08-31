import { Request, Response, NextFunction } from 'express';
import Product from '../models/products.model';
import Order from "../models/order.model";
import getDataUri from "../utils/datauri";
import { uploadFile } from "../utils/uploadFile";
import mongoose from 'mongoose';
import sendEmail from "../config/mail";
import { orderShippedTemplate, orderDeliveredTemplate } from "../constants/emailTemplate";
import { AuthenticatedRequest, CreateOrderBody, UpdateOrderStatusBody, MulterFile } from '../types/index';

// create new order
const createOrder = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { products, shippingAddress, paymentMethod } = req.body as CreateOrderBody;

    // Validate products
    if (!products || !Array.isArray(products) || products.length === 0) {
      res.status(400).json({ message: "Products are required to place an order" });
      return;
    }

    // Validate shipping address
    const requiredFields = ["ward", "tole", "street", "city", "district", "state"];
    for (let field of requiredFields) {
      if (!shippingAddress[field as keyof typeof shippingAddress]) {
        res.status(400).json({ message: `Shipping address field '${field}' is required.` });
        return;
      }
    }

    // Handle payment screenshot (only once)
    let paymentScreenshot = null;
    if (paymentMethod === "online") {
      const file = (req as any).file as MulterFile;
      if (!file) {
        res.status(400).json({ message: "Payment proof is required for online payments" });
        return;
      }

      const fileUri = getDataUri(file);
      paymentScreenshot = await uploadFile(
        fileUri,
        `payment-screenshot-${Date.now()}`,
        "payment-screenshots"
      );

      if (!paymentScreenshot) {
        res.status(500).json({ message: "Failed to upload payment screenshot" });
        return;
      }
    }

    let totalAmount = 0;
    const orderItems: any[] = [];

    // Process products and calculate total
    for (const item of products) {
      const { product: productId, quantity } = item;

      const product = await Product.findById(productId).session(session);
      if (!product) {
        await session.abortTransaction();
        res.status(404).json({ message: `Product with ID ${productId} not found` });
        return;
      }

      if (quantity > product.quantity) {
        await session.abortTransaction();
        res.status(400).json({
          message: `${product.name} has only ${product.quantity} item(s) left in stock.`,
        });
        return;
      }

      const unitPrice = product.price;
      const subtotal = unitPrice * quantity;
      totalAmount += subtotal;

      orderItems.push({
        product: product._id,
        productName: product.name,
        quantity,
        unitPrice,
        subtotal,
      });
    }

    // Create order
    const newOrder = new Order({
      user: req.user?._id,
      products: orderItems,
      totalAmount,
      shippingAddress,
      paymentMethod,
      payment_screenshot: paymentScreenshot,
    });

    await newOrder.save({ session });

    // Deduct product quantities
    for (const item of orderItems) {
      const product = await Product.findById(item.product).session(session);
      if (product) {
        product.quantity -= item.quantity;
        await product.save({ session });
      }
    }

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error("Order creation error:", error);
    next(error);
  }
};

// get user's orders
const getUserOrders = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const orders = await Order.find({ user: req.user?._id }).populate("products.product");
    res.status(200).json(orders);
  }
  catch (error) {
    next(error);
  }
};

// admin: get all oders
const getAllOrders = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const orders = await Order.find()
      .populate("user")
      .populate("products.product");

    res.status(200).json(orders);
  }
  catch (error) {
    next(error);
  }
};

// admin: update order status
const updateOrderStatus = async (req: Request<{ orderId: string }, {}, UpdateOrderStatusBody>, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    )
      .populate("user", "name emailAddress email")
      .populate("products.product", "name");

    if (!updatedOrder) {
      res.status(404).json({ message: "Order not found" });
      return;
    }

    const user = updatedOrder.user as any;
    if (!user) {
      console.warn("Order has no associated user");
    }

    const to = user?.emailAddress || user?.email;
    const name = user?.name || "Customer";

    // Build product names list from populated products
    const productNames = updatedOrder.products
      .map((p: any) => p.product?.name || p.productName || "a product")
      .join(", ");

    if (to && status === "shipped") {
      try {
        await sendEmail(
          to,
          `Your Order Has Been Shipped - Bidisha Stores`,
          orderShippedTemplate(name, productNames)
        );
      } catch (mailErr) {
        console.error("Failed to send shipped email:", mailErr);
      }
    } else if (to && status === "delivered") {
      try {
        await sendEmail(
          to,
          `Your Order Has Been Delivered - Bidisha Stores`,
          orderDeliveredTemplate(name, productNames)
        );
      } catch (mailErr) {
        console.error("Failed to send delivered email:", mailErr);
      }
    }

    res.status(200).json({ message: "Order status updated", order: updatedOrder });
  } catch (error) {
    next(error);
  }
};

export {
  createOrder, getUserOrders, getAllOrders, updateOrderStatus
};
