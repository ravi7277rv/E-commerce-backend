import express from 'express';
import { IsAuthenticated, AuthorizeRole } from '../middlewares/IsAuthenticated.js';
import { createProduct } from '../controllers/productControllers.js';

const router = express.Router();


router.route("/createProduct").post(IsAuthenticated,AuthorizeRole("admin"),createProduct)




export default router;





























