
import Product from "../models/Product.js"
import PriceHistory from "../models/PriceHistory.js"

const addProduct = async (req, res) => {
    try {
        const { name, store, link, price } = req.body

        if (!name || !store || price === undefined) {
            return res.status(400).json({
                message: "Please enter product name, store and price"
            })
        }

        if (Number(price) < 0 || Number.isNaN(Number(price))) {
            return res.status(400).json({
                message: "Please enter a valid price"
            })
        }

        const product = await Product.create({
            user: req.user._id,
            name,
            store,
            link,
            price: Number(price)
        })

        await PriceHistory.create({
            product: product._id,
            price: Number(price)
        })

        res.status(201).json({
            message: "Product added successfully",
            product
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({
            user: req.user._id
        })

        res.status(200).json({
            totalProducts: products.length,
            products
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const getProduct = async (req, res) => {
    try {
        const product = await Product.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const updateProduct = async (req, res) => {
    try {
        const { name, store, link, price } = req.body

        const product = await Product.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        if (name !== undefined) product.name = name
        if (store !== undefined) product.store = store
        if (link !== undefined) product.link = link

        if (price !== undefined) {
            if (Number(price) < 0 || Number.isNaN(Number(price))) {
                return res.status(400).json({
                    message: "Please enter a valid price"
                })
            }

            if (Number(price) !== product.price) {
                product.price = Number(price)

                await PriceHistory.create({
                    product: product._id,
                    price: Number(price)
                })
            }
        }

        await product.save()

        res.status(200).json({
            message: "Product updated successfully",
            product
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const updatePrice = async (req, res) => {
    try {
        const { price } = req.body

        if (price === undefined || Number(price) < 0 || Number.isNaN(Number(price))) {
            return res.status(400).json({
                message: "Please enter a valid price"
            })
        }

        const product = await Product.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        const oldPrice = product.price
        const newPrice = Number(price)

        let status = "No change"

        if (newPrice > oldPrice) {
            status = "Price increased"
        } else if (newPrice < oldPrice) {
            status = "Price decreased"
        }

        const difference = Math.abs(newPrice - oldPrice)

        if (newPrice !== oldPrice) {
            product.price = newPrice
            await product.save()

            await PriceHistory.create({
                product: product._id,
                price: newPrice
            })
        }

        res.status(200).json({
            message: "Price updated successfully",
            oldPrice,
            newPrice,
            difference,
            status,
            product
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const getPriceHistory = async (req, res) => {
    try {
        const product = await Product.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        const history = await PriceHistory.find({
            product: product._id
        }).sort({ createdAt: 1 })

        const lowestPrice = await PriceHistory.findOne({
            product: product._id
        }).sort({ price: 1 })

        const highestPrice = await PriceHistory.findOne({
            product: product._id
        }).sort({ price: -1 })

        res.status(200).json({
            product: product.name,
            currentPrice: product.price,
            lowestPrice: lowestPrice ? lowestPrice.price : product.price,
            highestPrice: highestPrice ? highestPrice.price : product.price,
            history
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        })

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        await PriceHistory.deleteMany({
            product: product._id
        })

        res.status(200).json({
            message: "Product deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export {
    addProduct,
    getProducts,
    getProduct,
    updateProduct,
    updatePrice,
    getPriceHistory,
    deleteProduct
}
