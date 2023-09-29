import express from 'express';
import { IsAuthenticated } from '../middlewares/IsAuthenticated.js';
import { createProduct } from '../controllers/productControllers.js';

const router = express.Router();


router.route("/createProduct").post(IsAuthenticated,createProduct)




export default router;





























