import mongoose from "mongoose";
import { myConfig } from "./myConfig.js";

const ConnectDB = () => {

    let mongo_uri = myConfig.mongo.string;

    if(!mongo_uri){
        console.log(`Mongodb uri is missing`);
    }

    mongoose.connect(mongo_uri)
    .then((conn) => {
        console.log(`Database is connected ${conn.connection.host}`);
    }).catch((error) => {
        console.log(error);
    })
}


export default ConnectDB;





























