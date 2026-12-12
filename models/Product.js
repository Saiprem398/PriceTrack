import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    name: {
        type: String,
        required: true
    },
    store: {
        type: String,
        required: true
    },
    link: {
        type: String
    },
    price: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
})

const Product = mongoose.model("Product", productSchema)

export default Product
