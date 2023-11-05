import Product from "../models/productModels.js";



//Create Product
export const createProduct = async (req, res) => {

    try {

        const { title, description, price, category, stock } = req.body;

        if (!title || !description || !price || !category || !stock) {
            return res.status(400)
                .json({
                    success: false,
                    message: "One or more field not be empty",
                    data: null,
                });
        };

        if (price < 0) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Price should not be negative value",
                    data: null,
                });
        };

        //images will be implementd when cloudinary will install

        const product = await Product.create({
            title: title,
            description: description,
            image: {
                public_id: "smaple public_id",
                url: "sample url",
            },
            price: price,
            category: category,
            stock: stock
        });

        return res.status(200)
            .json({
                success: true,
                message: "Product created successfully",
                data: product,
            });

        next();

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}



//GetAll Proudcts
export const getAllProducts = async (req, res) => {

    try {

        const products = await Product.find();
        if (!products) {
            return res.status(404)
                .json({
                    success: false,
                    message: "Products not found",
                    data: null,
                });
        };

        return res.status(200)
            .json({
                success: true,
                message: "All products found",
                data: products,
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

//Update Products
export const updateProduct = async (req, res) => {

    try {

        const { id } = req.params;
        const { title, description, price, category, stock } = req.body;


        if (!id) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Id did not recived",
                    data: null,
                });
        };

        if (!title || !description || !price || !category || !stock) {
            return res.status(400)
                .json({
                    success: false,
                    message: "One or more field not be empty",
                    data: null,
                });
        };

        const product = await Product.findById(id);
        if (!product) {
            return res.status(404)
                .json({
                    success: false,
                    message: "Product not found with this Id",
                    data: null,
                });
        };

        product.title = title;
        product.description = description;
        product.price = price;
        product.category = category;
        product.stock = stock;

        await product.save();

        return res.status(200)
            .json({
                success: true,
                message: "Product Updated",
                data: product,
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



//Review Product
export const reviewProduct = async (req, res) => {

    try {

        const { id } = req.params;
        const { comment, rating } = req.body;

        if (!id) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Id did not recived",
                    data: null,
                });
        };

        if (!comment || !rating) {
            return res.status(400)
                .json({
                    success: false,
                    message: "One or more filed id empty",
                    data: null,
                });
        };

        let product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found.',
            });
        }

        const review = {
            user: req.user._id,
            name: req.user.name,
            comment: comment,
            rating: Number(rating)
        }

        // console.log(review);
        let IsReviewed = await product.reviews.find(
            (rev) => rev.user.toString() === req.user._id.toString()
        )

        // console.log(IsReviewed)
        if (IsReviewed) {
            product.reviews.forEach(rev => {
                if (rev.user.toString() === req.user._id.toString()) {
                    rev.rating = rating
                    rev.comment = comment
                }
            });
        } else {
            product.reviews.push(review);
            product.numOfReviews = product.reviews.length;
        }


        let totalRating = 0;
        product.reviews.forEach((rev) => {
            totalRating += rev.rating;
        });

        let ratings = 0;
        if (product.reviews.length === 0) {
            ratings = 0;
        } else {
            ratings = totalRating / product.reviews.length;
        }


        product.ratings = ratings;
        await product.save();


        return res.status(200)
            .json({
                success: true,
                message: "Product is reviewed",
                data: product,
            })

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}

//Get Details of the products
export const getProductDetails = async (req, res) => {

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

        let product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found.',
            });
        };

        return res.status(200)
            .json({
                success: true,
                message: "Product details",
                data: product
            })

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}


// Get Product Reviews
export const getProductReviews = async ( req, res ) => {

    try {

        const { id } = req.params;
        if(!id){
            return res.status(400)
            .json({
                success:false,
                message:"Id did not recived",
                data:null,
            });
        };


        const product = await Product.findById(id)
        if(!product){
            return res.status(404)
            .json({
                success:false,
                message:"Product not found",
                data:null,
            });
        };

        return res.status(200)
        .json({
            success:true,
            message:"Product details found",
            data:product,
        });
        
    } catch (error) {
        return res.status(500)
        .json({
            success:false,
            message:error.message,
            data:null,
        });
    };
}

//Delete Product By Admin
export const deleteProduct = async ( req, res ) => {

    try {

        const { id } = req.params;
        if(!id){
            return res.status(400)
            .json({
                success:false,
                message:"Id did not recived",
                data:null,
            });
        };

        const product = await Product.deleteOne({ _id : id})
        return res.status(200)
        .json({
            success:false,
            message:"Product deleted successfully",  
            data:product,
        });
        
    } catch (error) {
        return res.status(500)  
        .json({
            success:false,
            message:error.message,
            data:null,
        });
    };
}


















































































