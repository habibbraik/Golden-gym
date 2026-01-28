import express from 'express';
const router = express.Router();
import { authenticateUser, authorizePermissions } from '../middleware/authentication.js';

import {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteAllOrders,
  deleteProduct,
  uploadImage,
} from '../controllers/productController.js';

import { getSingleProductReviews } from '../controllers/reviewController.js';

router
  .route('/')
  .post([authenticateUser, authorizePermissions('admin')], createProduct)
  .get(getAllProducts)
  .delete(deleteAllOrders)

router
  .route('/uploadImage')
  .post([authenticateUser, authorizePermissions('admin')], uploadImage);
router
  .route('/:id')
  .get(getSingleProduct)
  .patch([authenticateUser, authorizePermissions('admin')], updateProduct)
  .delete([authenticateUser, authorizePermissions('admin')], deleteProduct)

router.route('/:id/reviews').get(getSingleProductReviews);

export default router;
