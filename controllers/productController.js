import Product from '../models/Product.js';
import { StatusCodes } from 'http-status-codes';
import { NotFoundError } from '../errors/customErrors.js'
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs'
// import { BadRequestError } from '../errors/customErrors.js'
// import { dirname } from 'path';
// import { fileURLToPath } from 'url';
// import path from 'path';
// const __filename = fileURLToPath(import.meta.url)
// const __dirname = dirname(__filename);
const createProduct = async (req, res) => {
  req.body.user = req.user.userId;
  const product = await Product.create(req.body);
  res.status(StatusCodes.CREATED).json({ product })
};

const getAllProducts = async (req, res) => {
  const productsKickboxing= await Product.find({type:'KickboxingEquipment'});
  const productsSupplemts=await Product.find({type:'Supplemts'})
  res.status(StatusCodes.OK).json({productsKickboxing,productsSupplemts});
};
const deleteAllOrders = async(req,res) => {
  const products=await Product.deleteMany({})
  res.status(StatusCodes.OK).json({message: 'All products have been deleted'})
}

const getSingleProduct = async (req, res) => {
  const {id: productId} = req.params;
  const product = await Product.findOne({ _id: productId});

  if (!product) {
    throw new CustomError.NotFoundError(`No product with id : ${productId}`);
  }
  const type=product.type
  res.status(StatusCodes.OK).json({ product,type });
};

const updateProduct = async (req, res) => {
  const { id: productId } = req.params;
  const product = await Product.findOneAndUpdate({ _id: productId }, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new NotFoundError(`No product with id : ${productId}`);
  }

  res.status(StatusCodes.OK).json({ product });
};

const deleteProduct = async (req, res) => {
  const { id: productId } = req.params;
  const product = await Product.findOneAndDelete({ _id: productId });
  res.status(StatusCodes.OK).json({ msg: 'Success! Product removed.' });
};


// const uploadImage = async (req, res) => {
//   if (!req.files || !req.files.image) {
//     throw new BadRequestError('No File Uploaded');
//   }

//   const productImages = Array.isArray(req.files.image) ? req.files.image : [req.files.image];
//   let lastImagePath;

//   for (const productImage of productImages) {
//     if (!productImage.mimetype.startsWith('image')) {
//       throw new CustomError.BadRequestError('Please Upload Image');
//     }

//     const maxSize = 1024 * 1024;
//     if (productImage.size > maxSize) {
//       throw new CustomError.BadRequestError('Please upload image smaller than 1MB');
//     }

//     const imagePath = path.join(__dirname, '../public/uploads/', productImage.name);
//     await productImage.mv(imagePath);
//     lastImagePath = `/uploads/${productImage.name}`;
//   }

//   // Respond with the path of the last uploaded image only
//   res.status(StatusCodes.OK).json({ image: lastImagePath });
// };
const uploadImage = async (req, res) => {
  const result = await cloudinary.uploader.upload(
    req.files.image.tempFilePath,
    {
      use_filename: true,
      folder: 'file__upload',
    }
  );
  fs.unlinkSync(req.files.image.tempFilePath);
  return res.status(StatusCodes.OK).json({ image:result.secure_url  });
};



export {
  createProduct,
  getAllProducts,
  deleteAllOrders,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  uploadImage,
};
