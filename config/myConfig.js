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
const JWT_EXPIRE = process.env.JWT_EXPIRE || '5d';
const COOKIE_EXPIRE = process.env.COOKIE_EXPIRE || '5d';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

const SERVER = {
    hostname : SERVER_HOSTNAME,
    port : SERVER_PORT,
    frontendurl : FRONTEND_URL,
}

const KEY = {
    jwt_secret : JWT_SECRET,
    jwt_expire : JWT_EXPIRE,
    cookie_expire : COOKIE_EXPIRE,
}


//CLOUDINARY DETAILS
const CLOUDINARY_NAME = process.env.CLOUDINARY_NAME || '';
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY || '';
const CLOUDINARY_SECRET = process.env.CLOUDINARY_SECRET || '';


const CLOUDINARY = {
    cloudinary_name : CLOUDINARY_NAME,
    cloudinary_api_key : CLOUDINARY_API_KEY,
    cloudinary_secret : CLOUDINARY_SECRET,
}


//Brevo API KEY
const BREVO_API_KEY = process.env.BREVO_API_KEY || '';

const BREVO = {
    brevo_api_key : BREVO_API_KEY,
}

const myConfig = {
    mongo:MONGO,
    server:SERVER,
    key:KEY,
    brevo:BREVO,
    cloudinary:CLOUDINARY,
}


export { myConfig }




















