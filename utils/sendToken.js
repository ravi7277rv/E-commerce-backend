import jwt from 'jsonwebtoken';
import { myConfig } from '../config/myConfig.js';

export const SendToken = (user) => {

    const options = {
        expiresIn: myConfig.key.jwt_expire,
    };

    try {

        let token = jwt.sign({user:user}, myConfig.key.jwt_secret, options);

        return token;

    } catch (error) {
        
        throw new Error('Failed to generate token');
        
    }
};