import mongoose from 'mongoose';

const wishListSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    product_name:{
        type:String,
        required:[true,"Product name is required"],
    },
    description:{
        type:String,
        required:[true,"Description is required"],
    },
    price:{
        type:Number,
        required:[true,"Price is required"],
    },
    createdAt:{
        type:Date,
        default:Date.now(),
    },
    updatedAt:{
        type:Date,
        default:Date.now(),
    }
});

const Wishlist = mongoose.model("Wishlist",wishListSchema);

export default Wishlist;










































