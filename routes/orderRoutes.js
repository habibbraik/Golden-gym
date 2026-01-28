import express from 'express';
import { authenticateUser, authorizePermissions } from '../middleware/authentication.js';
import {
  getAllOrders,
  getSingleOrder,
  getCurrentUserOrders,
  createOrder,
  updateOrder,
  deleteAllOrders,
  deleteOrder,
} from '../controllers/orderController.js';

const router = express.Router();

router
  .route('/')
  .post(authenticateUser, createOrder)
  .get(authenticateUser, authorizePermissions('admin'), getAllOrders)
  .delete(authenticateUser,deleteAllOrders);
router.route('/showAllMyOrders').get(authenticateUser, getCurrentUserOrders);

router
  .route('/:id')
  .get(authenticateUser, getSingleOrder)
  .delete(authenticateUser,authorizePermissions('admin'),deleteOrder)
  .patch(authenticateUser, updateOrder);


export default router;
