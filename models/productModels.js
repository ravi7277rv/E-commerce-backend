import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, 'Enter the product title'],
    },
    description: {
        type: String,
        required: [true, 'Enter product desccription'],
    },
    image: {
        public_id: String,
        url: String,
    },
    price: {
        type: Number,
        required: [true, 'Enter product price'],
    },
    category: {
        type: String,
        required: [true, 'Enter product category'],
    },
    stock:{
      type:Number,
      required:[true, 'Enter the total stock of product']  
    },
    brand: {
        type: String,
    },
    ratings: {
        type: Number,
        default: 0,
    },
    numOfReviews: {
        type: Number,
        default: 0
    },
    reviews: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },
            name: {
                type: String,
            },
            comment: {
                type: String,
            },
            rating: {
                type: Number,
            },
        }
    ],
    features: [
        {
            type: String,
        }
    ],
    specifications: {
        type: String,
    },
    sellerInformation: {
        sellerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Seller',
        },
        storeName: {
            type: String,
        },
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
})

const Product = new mongoose.model('product',productSchema);

export default Product;








































































