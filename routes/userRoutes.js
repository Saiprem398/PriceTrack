import express from "express"
import { registerUser, loginUser } from "../controllers/userController.js"
import authMiddleware from "../middleware/authMiddleware.js"
import User from "../models/User.js"

const router = express.Router()

router.post("/register", registerUser)
router.post("/login", loginUser)

router.get("/profile", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            name: user.name,
            email: user.email
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

export default router
