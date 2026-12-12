import express from "express"
import {
    addProduct,
    getProducts,
    getProduct,
    updateProduct,
    updatePrice,
    getPriceHistory,
    deleteProduct
} from "../controllers/productController.js"
import authMiddleware from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, addProduct)
router.get("/", authMiddleware, getProducts)
router.get("/:id", authMiddleware, getProduct)
router.put("/:id", authMiddleware, updateProduct)
router.put("/:id/price", authMiddleware, updatePrice)
router.get("/:id/history", authMiddleware, getPriceHistory)
router.delete("/:id", authMiddleware, deleteProduct)

export default router
