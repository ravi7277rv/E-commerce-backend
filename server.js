import express from 'express';
import { myConfig } from './config/myConfig.js';
import cors from 'cors';
import ConnectDB from './config/database.js';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import bodyParser from 'body-parser';


//Initializing app from express
const app = express();

//Connecting to database
ConnectDB();

//Using middlewares
app.use(cors());
app.use(bodyParser.json({limit: '50mb'}));
app.use(bodyParser.urlencoded({limit: '50mb', extended: true}));

app.use(cookieParser());
app.use(fileUpload())

//Importing all routes
import user from './routes/userRoutes.js';
import product from './routes/productRoutes.js';
import cart from './routes/cartRoutes.js';
import wishlist from './routes/wishlistRoutes.js';


//Using the routes
app.use("/api/v1",user);
app.use("/api/v1",product);
app.use("/api/v1",cart);
app.use("/api/v1",wishlist);

// Listening the app on port
app.listen(myConfig.server.port,() => {
    console.log(`Server is running on http://127.0.0.1:${myConfig.server.port}`)
})