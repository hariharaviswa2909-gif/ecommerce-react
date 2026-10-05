const Product = require("../models/product");

const getProducts = async (req,res) => {
    try {
        const products =await Product.find();
        
        res.status(200).json({
            products
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch Products",
        });
    }
}

const createProduct = async (req,res) => {
    try {
        const {
            name,
            description,
            price,
            image,
            category,
            stock,
        } = req.body;

        const product = await Product.create({
            name,
            description,
            price,
            image,
            category,
            stock,
        });

        res.status(201).json({
            message:"Product created succesfully",
        });
    } catch (error) {
        res.status(500).json ({
            message:"Failed to create product",
            error: error.message,
        });
    }
};

module.exports = {
    getProducts,
    createProduct,
};