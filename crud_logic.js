import { Product } from "./product.js"


const getProduct = async(req, res)=>{
    try {
        const product = await Product.find({})

        res.send(200).json({
            message: "all prodcts are fetched successfully",
            product: product
        })
        
    } catch (error) {
        res.status(500).json({
            message: "internal server error",
            error: error

        })
        
    }

}

// product get by id --

const getProductById = async(req, res)=>{
    try {
        const id = req.params.id
        const product = await Product.findById(id)

        res.send(200).json({
            message: "prodct are fetched successfully",
            product: product
        })
        
    } catch (error) {
        res.status(500).json({
            message: "internal server error",
            error: error

        })
        
    }

}

// add product --
const postProduct = async(req, res)=>{
    try {

        const {name, price} = req.body
        
        const product = await Product.create({
            name,
            price

        })

        res.send(200).json({
            message: "prodct are fetched successfully",
            product: product
        })
        
    } catch (error) {
        res.status(500).json({
            message: "internal server error",
            error: error

        })
        
    }

}


// update particular product --

const putProduct = async(req, res)=>{
    try {

        const id = req.params.id
        const {name , price} = req.body
        
        const product = await Product.findByIdAndProduct(id,
            {
                name,
                price
            },
            {
                new: true,
                runValidators: true
            }
        )

        res.send(200).json({
            message: "prodct are updated successfully",
            product: product
        })
        
    } catch (error) {
        res.status(500).json({
            message: "internal server error",
            error: error

        })
        
    }

}


// delete particular product --

const deleteProduct = async(req, res)=>{
    try {

        const id = req.params.id
        
        const product = await Product.findByIdAndDelete(id)

        res.send(200).json({
            message: "prodct are deleted successfully",
        })
        
    } catch (error) {
        res.status(500).json({
            message: "internal server error",
            error: error

        })
        
    }

}

// delete all particular product --

const deleteAllProducts = async(req, res)=>{
    try {

        
        const product = await Product.DeleteMany({})

        res.send(200).json({
            message: "all prodct are deleted successfully",
        })
        
    } catch (error) {
        res.status(500).json({
            message: "internal server error",
            error: error

        })
        
    }

}

export {
    getProduct,
    getProductById,
    postProduct,
    putProduct,
    deleteAllProducts,
    deleteProduct
}