import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
    itemId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
    },
    title:{
        type:String,
        required:[true,'Product name is required'],
    },
    price:{
        type:Number,
        required:[true,'Price of product is required'],
    },
    quantity:{
        type:Number,
        required:[true,'Quantity of product is required'],
    },
    totalPrice:{
        type:Number,
        required:[true,'Total price is required'],
    },
    image:{
        public_id:String,
        url:String,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    addedAt:{
        type:Date,
        default:Date.now(),
    },
    updatedAt:{
        type:Date,
        default:Date.now(),
    },
})

const Cart = new mongoose.model("Cart",cartSchema);

export default  Cart;