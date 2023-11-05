import Cart from "../models/cartModles.js";
import Product from '../models/productModels.js';




//Add item to cart
export const addItemToCart = async (req, res) => {

    try {

        const { id } = req.params;
        if (!id) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Id did not recived",
                    data: null,
                });
        };

        const { quantity } = req.body;
        if (!quantity) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Quantity of Product is required",
                    data: null,
                });
        };

        let item = await Cart.find({ itemId: id });
        if(item){
            return res.status(403)
            .json({
                success:false,
                message:"Item Already Exist in Your Cart",
                // data:item,
            });
        };

        let product = await Product.findById(id);
        if (!product) {
            return res.status(404)
                .json({
                    success: false,
                    message: 'Product Not Found',
                    data: null,
                });
        };

        let totalPrices = quantity * product.price;

        let cartItem = await Cart.create({ 
            itemId: product._id,
            title: product.title,
            price: product.price,
            quantity: quantity,
            totalPrice: totalPrices,
            image: {
                public_id: product.image.public_id,
                url: product.image.url,
            },
            user: req.user._id
         });


        return res.status(200)
            .json({
                success: true,
                message: "Item Added To Cart",
                data: cartItem,
            });

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}


//Get Items from cart
export const getItemFromCart = async ( req, res ) => {

    try {

        const items = await Cart.find({
            user : req.user._id
        })

        return res.status(200)
        .json({
            success:true,
            message:"Items found in Cart",
            data:items,
        })
        
    } catch (error) {
        return res.status(500)
        .json({
            success:false,
            message:error.message,
            data:null,
        });
    };
}


//Remove Item from Cart
export const removeItemFromCart = async ( req, res ) => {

    try {

        const { id } = req.params;
        if(!id){
            return res. status(400)
            .json({
                success:false,
                message:"Id did not recived",
                data:null,
            });
        };

        let item = await Cart.find({ user : req.user._id })
        
        return res.status(200)
        .json({
            success:true,
            message:"Item is removed from cart",
            data:item,
        })
    } catch (error) {
        return res.status(500)
        .json({
            success:false,
            message:error.message,
            data:null,
        });
    };
}




























































































































