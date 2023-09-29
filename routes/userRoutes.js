import express from 'express';
import { deleteSingleUser, deleteUserProfile, getAllUsers, getSingleUserById, loginUser, registerUser, updatePassword, updateUserProfile } from '../controllers/userControllers.js';
import { IsAuthenticated } from '../middlewares/IsAuthenticated.js';


const router = express.Router();

//By Users  
router.route("/registerUser").post(registerUser)
router.route("/loginUser").post(loginUser)
router.route("/updatePassword").put(IsAuthenticated,updatePassword)
router.route("/updateUserProfile").put(IsAuthenticated,updateUserProfile)
router.route("/deleteUserProfile").delete(IsAuthenticated,deleteUserProfile)


//By Admin
router.route("/getSingleUser").get(IsAuthenticated,getSingleUserById)
router.route("/deleteSingleUser").delete(IsAuthenticated,deleteSingleUser)
router.route("/getAllUsers").get(IsAuthenticated,getAllUsers)



export default router;