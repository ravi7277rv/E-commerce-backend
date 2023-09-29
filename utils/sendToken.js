import jwt from 'jsonwebtoken';
import { myConfig } from '../config/myConfig.js';

export const SendToken = (user) => {

    const options = {
        expiresIn: "90d",
    };

    try {

        let token = jwt.sign(user, myConfig.key.jwt_secret, options);

        return token;

    } catch (error) {
        
        throw new Error('Failed to generate token');
        
    }
};