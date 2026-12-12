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
        const search = req.query.search || ""
        const store = req.query.store || ""
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 10
        const skip = (page - 1) * limit

        const filter = {
            user: req.user._id
        }

        if (search) {
            filter.name = { $regex: search, $options: "i" }
        }

        if (store) {
            filter.store = { $regex: store, $options: "i" }
        }

        const products = await Product.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)

        const totalProducts = await Product.countDocuments(filter)

        res.status(200).json({
            page,
            totalPages: Math.ceil(totalProducts / limit),
            totalProducts,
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

        product.price = Number(price)
        await product.save()

        await PriceHistory.create({
            product: product._id,
            price: Number(price)
        })

        res.status(200).json({
            message: "Price updated successfully",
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

        let lowestPrice = product.price
        let highestPrice = product.price

        for (let i = 0; i < history.length; i++) {
            if (history[i].price < lowestPrice) {
                lowestPrice = history[i].price
            }

            if (history[i].price > highestPrice) {
                highestPrice = history[i].price
            }
        }

        res.status(200).json({
            product: product.name,
            currentPrice: product.price,
            lowestPrice,
            highestPrice,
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
