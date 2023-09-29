import Product from "../models/productModels.js";



export const createProduct = async (req, res, next) => {

    try {

        const { title, description, price, category } = req.body;

        if (!title || !description || !price || !category) {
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
            category: category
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






























































































