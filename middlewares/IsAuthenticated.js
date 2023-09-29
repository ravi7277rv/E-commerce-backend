import jwt from 'jsonwebtoken';
import { myConfig } from '../config/myConfig.js';
import User from '../models/userModels.js';

export const IsAuthenticated = async (req, res, next) => {
    
    let token = req.headers.authorization;

    if (!token) {
        return res.status(400).json({
            success: false,
            message: "You are Unauthorized",
        });
    }

    try {

        let decoded = jwt.verify(token, myConfig.key.jwt_secret);
        let id = decoded._id;
        
        const user = await User.findOne({ _id: id });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid token or user not found",
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid token",
        });
    }
};








































































































