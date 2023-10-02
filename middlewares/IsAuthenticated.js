import jwt from 'jsonwebtoken';
import { myConfig } from '../config/myConfig.js';
import User from '../models/userModels.js';

export const IsAuthenticated = async (req, res, next) => {
    
    let tokenfromHeaders = req.headers.authorization;
    let tokenFromCookies = req.cookies.token;

    // console.log(`This is headers token ${tokenfromHeaders}`);
    // console.log(`This is cookies token ${tokenFromCookies}`);

    if (!tokenfromHeaders || !tokenFromCookies) {
        return res.status(401).json({
            success: false,
            message: "You are Unauthorized",
        });
    }

    if(tokenFromCookies !== tokenfromHeaders) {
        return res.status(401)
        .json({
            success:false,
            message:"UnAuthorize",
        });
    };
    try {

        let decoded = jwt.verify(tokenfromHeaders, myConfig.key.jwt_secret);
        
        let id = decoded.user._id;
        
        const user = await User.findOne({ _id : id });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found",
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


export const AuthorizeRole = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You are not authorized to perform this action.'
            });
        }
        next(); 
    };
};





































































































