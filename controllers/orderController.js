import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { StatusCodes } from 'http-status-codes';
import { BadRequestError,NotFoundError } from '../errors/customErrors.js'
import  checkPermissions  from '../utils/checkPermissions.js';

export const createOrder = async (req, res) => {
  const { items: cartItems, shippingFee,discount,address,wilaya,city,paymentMethod,phoneNumber,codePostal,firstName,lastName} = req.body;
  if (!cartItems || cartItems.length < 1 ) {
    throw new BadRequestError('No cart items provided');
  }
  if (!shippingFee || !address || !wilaya || !city || !paymentMethod || !phoneNumber || !codePostal || !firstName || !lastName ) {
    throw new BadRequestError(
      'Please provide tax and shipping'
    );
  }

  let orderItems = [];
  let subtotal = 0;
  let totalAmountt=0;

  for (const item of cartItems) {

    const dbProduct = await Product.findOne({ _id:item.product });
    if (!dbProduct) {
      throw new NotFoundError(
        `No product with id : ${item.id}`
      );
    }
    const { name, price, image,subtitle, _id } = dbProduct;
    const singleOrderItem = {
      id:item.id,
      amount: item.amount,
      name,
      subtitle,
      flavors: item.flavors,
      sizes: item.sizes,
      price,
      image,
      product: _id,
    };
    // add item to order
    orderItems = [...orderItems, singleOrderItem];
    // calculate subtotal
    subtotal += item.amount * price;

    totalAmountt += item.amount
  }
  // calculate total
  const total = discount + shippingFee + subtotal;
  const totalAmount=totalAmountt

  const order = await Order.create({
    orderItems,
    total,
    subtotal,
    totalAmount,
    shippingFee,
    address,
    wilaya,
    city,
    paymentMethod,
    phoneNumber,
    codePostal,
    firstName,
    lastName,
    discount,
    user: req.user.userId,
  });

    for (const item of cartItems) {
      const dbProduct = await Product.findOne({ _id: item.product });
      if (!dbProduct) {
        throw new NotFoundError(`No product with id: ${item.product}`);
      }

      dbProduct.inventory -= item.amount;
      if (dbProduct.inventory < 0) {
        dbProduct.inventory = 0;
      }
      dbProduct.Sold += item.amount;
      await dbProduct.save();
    }

  res
    .status(StatusCodes.CREATED)
    .json({ order});
};
export const getAllOrders = async (req, res) => {
  const orders = await Order.find({})
  .sort('-createdAt')
  .populate({ path: 'user', select: 'name email' });
  ;
  const result = await Order.aggregate([
    {
      $group: {
        _id: null,
        TotalRevenue: { $sum: '$total' }
      }
    }
  ]);
  const totalRevenue = result.length > 0 ? result[0].TotalRevenue : 0;
  res.status(StatusCodes.OK).json({ orders, count: orders.length, totalRevenue});
};
export const deleteAllOrders = async (req, res) => {
    const orders = await Order.deleteMany({user:req.user.userId});
    checkPermissions(req.user, orders.user);
    res.status(StatusCodes.OK).json({ message: 'All orders have been deleted'});
};
export const getSingleOrder = async (req, res) => {
  const { id: orderId } = req.params;
  const order = await Order.findOne({ _id: orderId })
  if (!order) {
    throw new CustomError.NotFoundError(`No order with id : ${orderId}`);
  }
  checkPermissions(req.user, order.user);
  res.status(StatusCodes.OK).json({ order });
};

export const getCurrentUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.userId });
  res.status(StatusCodes.OK).json({ orders, count: orders.length });
};

// export const updateOrder = async (req, res) => {
//   const { id: orderId } = req.params;


//   const order = await Order.findOne({ _id: orderId });
//   if (!order) {
//     throw new CustomError.NotFoundError(`No order with id : ${orderId}`);
//   }
//   checkPermissions(req.user, order.user);

//   order.status = 'Cancelled';
//   await order.save();

//   res.status(StatusCodes.OK).json({ order });
// };
// export const updateOrder = async (req, res) => {
//   const { id: orderId } = req.params;
//   const{status,items:cartItems}=req.body

//   const order = await Order.findOneAndUpdate(
//     { _id: orderId },
//     { status},
//     { new: true, runValidators: true }
//   );

//   if (!order) {
//     throw new CustomError.NotFoundError(`No order with id: ${orderId}`);
//   }
// if(order.status==='Cancelled'){
//   for (const item of cartItems) {
//     const dbProduct = await Product.findOne({ _id: item.product });
//     if (!dbProduct) {
//       throw new NotFoundError(`No product with id: ${item.product}`);
//     }

//     dbProduct.inventory += item.amount;
//     dbProduct.Sold -= item.amount;
//     await dbProduct.save();
//   }

// }
//   checkPermissions(req.user, order.user);

//   res.status(StatusCodes.OK).json({ order });
// };


// export const updateOrder = async (req, res) => {
//   const { id: orderId } = req.params;
//   const { status, items: cartItems } = req.body;

//   try {
//     // Update the order status
//     const order = await Order.findOneAndUpdate(
//       { _id: orderId },
//       { status },
//       { new: true, runValidators: true }
//     );

//     // If order not found, throw an error
//     if (!order) {
//       throw new CustomError.NotFoundError(`No order with id: ${orderId}`);
//     }

//     console.log(`Order status updated to: ${order.status}`); // Debug log

//     // If order is cancelled, update product inventory and sold count
//     if (order.status === 'Cancelled') {
//       for (const item of cartItems) {
//         const dbProduct = await Product.findOne({ _id: item.product });

//         // If product not found, throw an error
//         if (!dbProduct) {
//           throw new NotFoundError(`No product with id: ${item.product}`);
//         }

//         console.log(`Updating inventory for product: ${item.product}`); // Debug log

//         dbProduct.inventory += item.amount;
//         dbProduct.sold -= item.amount;
//         await dbProduct.save();

//         console.log(`Updated inventory for product: ${item.product}`); // Debug log
//       }
//     }

//     // Check permissions
//     checkPermissions(req.user, order.user);

//     // Send the response
//     res.status(StatusCodes.OK).json({ order });
//   } catch (error) {
//     console.error(`Error updating order: ${error.message}`); // Error log
//     res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: error.message });
//   }
// };

export const updateOrder = async (req, res) => {
  const { id: orderId } = req.params;
  const { status } = req.body;

  if (!status) {
    throw new BadRequestError('Status is required');
  }

  const order = await Order.findById(orderId);
  if (!order) {
    throw new NotFoundError(`No order with id: ${orderId}`);
  }

  if (order.status === 'Cancelled') {
    throw new BadRequestError('Order is already cancelled');
  }

  if (status === 'Cancelled') {
    // Revert stock and sold quantities
    for (const item of order.orderItems) {
      const dbProduct = await Product.findById(item.product);
      if (!dbProduct) {
        throw new NotFoundError(`No product with id: ${item.product}`);
      }

      dbProduct.inventory += item.amount;
      dbProduct.Sold = Math.max(0, dbProduct.Sold - item.amount);
      await dbProduct.save();
    }
  }

  order.status = status;
  await order.save();

  res.status(StatusCodes.OK).json({ order });
};


export const deleteOrder = async (req,res) => {
  const { id: orderId } = req.params;
  const order = await Order.findOneAndDelete(
    { _id: orderId }
  );
  res.status(StatusCodes.OK).json({msg:'delete order Successfully'})
}
export default {
  getAllOrders,
  deleteAllOrders,
  getSingleOrder,
  getCurrentUserOrders,
  createOrder,
  updateOrder,
  deleteOrder,
};
