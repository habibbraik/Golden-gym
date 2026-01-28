import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, 'Please provide product name'],
      maxlength: [100, 'Name can not be more than 100 characters'],
    },
    subtitle: {
      type: String,
      trim: true,
      required: [true, 'Please provide product name'],
      maxlength: [100, 'Name can not be more than 100 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide product price'],
      default: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    offer:{
      type:String,
      required:true,
      enum: ['', '10% off with membership'],
      default:'10% off with membership',
    },
    description: {
      type: String,
      required: [true, 'Please provide product description'],
      maxlength: [1000, 'Description can not be more than 1000 characters'],
    },
    ingredients: {
      type: [String],
      required: [true, 'Please provide product ingredients'],
      maxlength: [1000, 'ingredients can not be more than 1000 characters'],
    },
    directions:{
      type: String,
      required: [true, 'Please provide product Directions'],
      maxlength: [1000, 'Directions can not be more than 1000 characters'],
    },
    warnings:{
      type: String,
      required: [true, 'Please provide product Warnings'],
      maxlength: [1000, 'Warnings can not be more than 1000 characters'],
    },
    image: {
      type: String,
      required:true,
    },
    category: {
      type: String,
      required: [true, 'Please provide product category'],
      enum: ['Pre-workout', 'Post-workout', 'Creatine','Proteine'],
    },
    type:{
      type:String,
      required: [true, 'Please provide product type'],
      enum:['Supplemts','KickboxingEquipment']
    },
    flavors: {
      type: [String],
      default:['Strawberry', 'Cherry','Lime'],
      enum:['Strawberry', 'Cherry','Lime'],
      required: true,
    },
    discount:{
      type:Number,
      required:true,
      default:-300,
    },
    totalSold:{
      type:Number,
      default:0,
    },
    sizes: {
      type: [String],
      default:['1kg', '2kg','5kg'],
      enum:['1kg', '2kg','5kg'],
      required: true,
    },
    status:{
      type: Boolean,
      default: true,
    },
    freeShipping: {
      type: Boolean,
      default: false,
    },
    inventory: {
      type: Number,
      default: 15,
    },
    Sold:{
      type: Number,
      default:0,
    },
    averageRating: {
      type: Number,
      default: 0,
    },
    allRating: {
      type: [
        {
          rating: {
            type: Number,
            required: true,
          },
          count: {
            type: Number,
            required: true,
          },
        },
      ],
      default: [],
    },
    numOfReviews: {
      type: Number,
      default: 0,
    },
    user: {
      type:mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);


ProductSchema.pre('remove', async function (next) {
  await this.model('Review').deleteMany({ product: this._id });
});

export default mongoose.model('Product', ProductSchema);
