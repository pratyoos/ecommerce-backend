import mongoose, { Schema } from 'mongoose';
import { FileSchema } from './file.model.js';
import { IOrder, IOrderItem, IShippingAddress } from '../types/index';

const orderSchema = new Schema<IOrder>({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            quantity: {
                type: Number,
                required: true,
                min: 1,
            },
            unitPrice: {
                type: Number,
                required: true,
                min: 0,
            },
            subtotal: {
                type: Number,
                required: true,
                min: 0,
            }
        },
    ],

    totalAmount: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'pending',
    },

    shippingAddress: {
        ward: { type: String, required: true },
        tole: { type: String, required: true },
        street: { type: String, required: true },
        city: { type: String, required: true },
        district: { type: String, required: true },
        state: { type: String, required: true }
    },

    paymentMethod: {
        type: String,
        enum: ['cod', 'online'],
        default: 'cod'
    },
    payment_screenshot: {
        type: FileSchema,
        required: false
    },
}, { timestamps: true });

const Order = mongoose.model<IOrder>('Order', orderSchema);
export default Order;
