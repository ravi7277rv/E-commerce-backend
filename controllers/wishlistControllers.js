import Wishlist from "../models/wishlistModles.js";

export const addToWishList = async (req, res) => {

    try {

        const {pId } = req.params.id;
        if(!pId){
            return res.status(400)
                .json({
                    success:false,
                    message:"Product Id did not recived",
                });
        };

        const pro = await Wishlist.findOne({_id:pId});
        if(pro){
            return res.status(400)
                .json({
                    success:false,
                    message:"Product already exist indise the wishlist",
                });
        };

        product = await Wishlist.create({
            user:req.user._id,
            product_name:pro.title,
            description:pro.description,
            price:pro.price
        })

        return res.status(200)
        .json({
            success:true,
            message:"Item added to wishlist",
            data:product
        })
        
    } catch (error) {
        return res.status(500)
            .json({
                success:false,
                message:error.message,
            });
    };
};


export const removeFromWishlist = async (req, res) => {

    try {

        const { id } = req.params.id;
        if(!id){
            return res.status(400)
                .json({
                    success:false,
                    message:"Id did not recived",
                });
        };

        const item = await Wishlist.findByIdAndDelete(id);

        return res.status(200)
            .json({
                success:true,
                message:"Item has been removed from the Wishlist",
                data:item,
            });
        
    } catch (error) {
        return res.status(500)
        .json({
            success:false,
            message:error.message,
        });
    };
};

































