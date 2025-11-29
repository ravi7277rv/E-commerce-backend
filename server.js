import express from "express";
import { myConfig } from "./config/myConfig.js";
import cors from "cors";
import ConnectDB from "./config/database.js";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import bodyParser from "body-parser";
import swaggerUi from "swagger-ui-express";
import fs from "fs";
import path from "path";

//Initializing app from express
const app = express();

//Connecting to database
ConnectDB();

//Importing the OpenAPI documentation || if am using this below code then i need to restart the server to see the changes
// const swaggerDocument = YAML.load("./docs/openapi.yaml");
// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Serve all docs files so $ref can load users.json
app.use("/api-docs", express.static(path.join(process.cwd(), "docs")));

app.use("/api-docs", swaggerUi.serve, (req, res, next) => {
  const swaggerPath = path.join(process.cwd(), "docs", "openapi.json");
  const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, "utf8"));
  swaggerUi.setup(swaggerDocument)(req, res, next);
});

//Using middlewares
app.use(cors());
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));

app.use(cookieParser());
app.use(fileUpload());

//Importing all routes
import user from "./routes/userRoutes.js";
import product from "./routes/productRoutes.js";
import cart from "./routes/cartRoutes.js";
import wishlist from "./routes/wishlistRoutes.js";

//Using the routes
app.use("/api/v1", user);
app.use("/api/v1", product);
app.use("/api/v1", cart);
app.use("/api/v1", wishlist);

// Listening the app on port
app.listen(myConfig.server.port, () => {
  console.log(`Server is running on http://127.0.0.1:${myConfig.server.port}`);
  console.log(
    `API Documentation is running on http://127.0.0.1:${myConfig.server.port}/api-docs`
  );
});
