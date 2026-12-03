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
            category,
            stock,
        } = req.body;

        if(!req.file) {
            return res.status(400).json({
                message: "Image file is required",
            });
        }

        const image= `uploads/products/${req.file.filename}`;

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

const updateProduct = async (req,res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            stock,
        }   = req.body;

        const product =  await Product.findById(req.params.id);

        if(!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name,
                description,
                price,
                category,
                stock,
            },
            { new: true }
        );

        if(req.file) {
            updatedProduct.image = `uploads/products/${req.file.filename}`;
            await updatedProduct.save();
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update product",
            error: error.message,
        });
    }
};

const deleteProduct = async (req,res) => {
    try {
        const product = await Product.findById(req.params.id);

        if(!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        await Product.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete product",
            error: error.message,
        });
    }
};

module.exports = {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
};