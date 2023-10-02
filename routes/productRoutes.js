import express from 'express';
import { IsAuthenticated, AuthorizeRole } from '../middlewares/IsAuthenticated.js';
import { createProduct, deleteProduct, getAllProducts, getProductDetails, reviewProduct, updateProduct } from '../controllers/productControllers.js';

const router = express.Router();


router.route("/createProduct").post(IsAuthenticated,AuthorizeRole("admin"),createProduct)

router.route("/getAllProducts").get(IsAuthenticated,getAllProducts)

router.route("/updateProduct/:id").put(IsAuthenticated,AuthorizeRole('admin'),updateProduct)

router.route("/reviewProduct/:id").put(IsAuthenticated,reviewProduct)

router.route("/productDetails/:id").get(IsAuthenticated,getProductDetails)

router.route("/deleteProduct/:id").delete(IsAuthenticated,AuthorizeRole('admin'),deleteProduct)


export default router;





























