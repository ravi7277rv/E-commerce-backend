import express from 'express';
import { IsAuthenticated } from '../middlewares/IsAuthenticated.js'
import { addItemToCart, getItemFromCart, removeItemFromCart } from '../controllers/cartControllers.js';


const router = express.Router();

router.route("/addItemToCart/:id").post(IsAuthenticated,addItemToCart)

router.route("/getItemsFromCart").get(IsAuthenticated,getItemFromCart)

router.route("/removeItemFromCart/:id").get(IsAuthenticated,removeItemFromCart)


export default router;