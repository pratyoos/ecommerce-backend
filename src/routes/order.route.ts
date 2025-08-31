import express from 'express';

import {
    createOrder,
    getAllOrders,
    getUserOrders,
    updateOrderStatus
} from '../controllers/order.controller';

import { isAuthenticated, isAdmin } from '../middlewares/auth';
import singleUpload from '../middlewares/multer';
import { uploadErrorHandler } from '../middlewares/uploadErrorHandler';

const router = express.Router();

//place new orders
router.post('/', isAuthenticated, singleUpload, createOrder, uploadErrorHandler);

//get user's orders
router.get('/my-orders', isAuthenticated, getUserOrders);

//admin: get all orders
router.get('/all-orders', isAdmin, getAllOrders);

//admin: update order status
router.patch('/:orderId/status', isAdmin, updateOrderStatus);

export default router;
