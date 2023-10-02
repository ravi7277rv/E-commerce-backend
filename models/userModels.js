import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Enter the user anme'],
        minLength: [3, 'Name should be of min 3 character'],
    },
    email: {
        type: String,
        required:[true,'Enter user email-id'],
        unique:true,
    },
    phone:{
        type:Number,
        required:[true,'Enter Phone number'],
    },
    avatar:{
        public_id:String,
        url:String,
    },
    password:{
        type:String,
        required:[true,'Password is required'],
        minLength:[8,'Password should be of min 8 char'],
    },
    account_status:{
        type:String,
        default:'unverified'
    },
    role:{
        type:String,
        default:"user",
    },
    user_status:{
        type:String,
        default:'unactive'
    },
    created_at:{
        type:Date,
        default:Date(Date.now()),
    },
    last_loggedIn:{
        type:Date,
        default:Date(Date.now()),
    },
    resetPasswordToken: {
        type:String,
    } ,
    resetPasswordExpire: {
        type:Date,
    },

})


const User = new mongoose.model("user", userSchema);

export default User;
