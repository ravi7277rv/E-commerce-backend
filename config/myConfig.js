import { config } from "dotenv";

config();


//MONGO DETAILS
const MONGO_USERNAME = ""; // MONGO DB User Name 
const MONGO_PASSWORD = ""; // MONGO DB Password
const MONGO_DATABASE = ""; // MONGO DB Database
const MONGO_STRING = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ecommerce'; // MONGO String 

const MONGO = {
    username : MONGO_USERNAME,
    password : MONGO_PASSWORD,
    database : MONGO_DATABASE,
    string : MONGO_STRING,
}


//SERVER DETIALS
const SERVER_HOSTNAME = process.env.HOSTNAME || 'localhost'; // SERVER HOST name
const SERVER_PORT = process.env.PORT || 5600;  // PORT number on which the server is running
const JWT_SECRET = process.env.JWT_SECRET || 'K#JJHG$JH@KJh%KJh^JH&JH!Kj@kj#lk$jk%j%kj^^k#@k$jk%jj#j@h'; // SECRET KEY of the jwt
const JWT_EXPIRE = process.env.JWT_EXPIRE || '5d'; // NUMBER of the days after which the jwt will expire
const COOKIE_EXPIRE = process.env.COOKIE_EXPIRE || '5d'; // NUMBER of the days after which the cookies will expire
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000'; // This is the url on which the frontend is running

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
const CLOUDINARY_NAME = process.env.CLOUDINARY_NAME || ''; // Name of the cloudinary
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY || ''; // API KEY of the cloudinary
const CLOUDINARY_SECRET = process.env.CLOUDINARY_SECRET || ''; // SECRET KEY  of the cloudinary


const CLOUDINARY = {
    cloudinary_name : CLOUDINARY_NAME,
    cloudinary_api_key : CLOUDINARY_API_KEY,
    cloudinary_secret : CLOUDINARY_SECRET,
}


//Brevo API KEY
const BREVO_API_KEY = process.env.BREVO_API_KEY || ''; // used for the email purpose 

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




















