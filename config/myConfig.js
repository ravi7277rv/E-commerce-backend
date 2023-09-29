import { config } from "dotenv";

config();


//MONGO DETAILS
const MONGO_USERNAME = "";
const MONGO_PASSWORD = "";
const MONGO_DATABASE = "";
const MONGO_STRING = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ecommerce';

const MONGO = {
    username : MONGO_USERNAME,
    password : MONGO_PASSWORD,
    database : MONGO_DATABASE,
    string : MONGO_STRING,
}


//SERVER DETIALS
const SERVER_HOSTNAME = process.env.HOSTNAME || 'localhost';
const SERVER_PORT = process.env.PORT || 5600;
const JWT_SECRET = process.env.JWT_SECRET || 'K#JJHG$JH@KJh%KJh^JH&JH!Kj@kj#lk$jk%j%kj^^k#@k$jk%jj#j@h';

const SERVER = {
    hostname : SERVER_HOSTNAME,
    port : SERVER_PORT
}

const KEY = {
    jwt_secret : JWT_SECRET
}


//CLOUDINARY DETAILS
const CLOUDINARY_NAME = process.env.CLOUDINARYNAME || '';
const CLOUDINARY_API_KEY = process.env.CLOUDINARYAPIKEY || '';
const CLOUDINARY_SECRET = process.env.CLOUDINARYSECRET || '';


const CLOUDINARY = {
    cloudinary_name : CLOUDINARY_NAME,
    cloudinary_api_key : CLOUDINARY_API_KEY,
    cloudinary_secret : CLOUDINARY_SECRET,
}


const myConfig = {
    mongo:MONGO,
    server:SERVER,
    key:KEY,
    cloudinary:CLOUDINARY,
}


export { myConfig }




















