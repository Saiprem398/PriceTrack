import jwt from "jsonwebtoken"
import User from "../models/User.js"

const authMiddleware = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization

        if (!authorization) {
            return res.status(401).json({
                message: "Please login first"
            })
        }

        const token = authorization.split(" ")[1]

        if (!token) {
            return res.status(401).json({
                message: "Please login first"
            })
        }

        const userData = jwt.verify(token, process.env.JWT_SECRET)
        const loggedInUser = await User.findById(userData.userId)

        if (!loggedInUser) {
            return res.status(401).json({
                message: "User not found"
            })
        }

        req.user = loggedInUser
        next()
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }
}

export default authMiddleware
