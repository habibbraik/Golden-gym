import { readFile } from 'fs/promises'
import mongoose from 'mongoose';
import dotenv from 'dotenv'
dotenv.config()
import User from './models/User.js'
import Product from './models/Product.js';


try{
 await mongoose.connect(process.env.MONGO_URL);
 const user=await User.findOne({email:'habibbraik78@gmail.com'})
 const jsonProducts= JSON.parse(await readFile(new URL('./utils/MOCK_DATA.json',import.meta.url)))

 const products=jsonProducts.map((product)=>{
    return{...product,user:user._id};
 })
//  await Product.deleteMany({user:user._id})
 await Product.create(products)
 console.log('Success!!!')
 process.exit(0)
}catch(error){
console.log(error)
process.exit(1)
}