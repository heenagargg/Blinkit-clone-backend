import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import helmet from "helmet";
import connectDB from "./config/connectDB.js";
import userRouter from "./routes/userRoutes.js";
import categoryRouter from "./routes/categoryRoutes.js";
import uploadRouter from "./routes/uploadRoutes.js";
import subCategoryRouter from "./routes/subCategoryRoutes.js";
import productRouter from "./routes/productRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import addressRouter from "./routes/addressRoute.js";
import orderRouter from "./routes/orderRoute.js";
import path from "path";

const app = express();

app.use(
  cors({
    credentials: true,
    origin: (origin, callback) => {
      callback(null, origin || "*"); // allow all origins dynamically
    },
  })
);
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "src")));
app.use(cookieParser());
// app.use(morgan())
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

connectDB();

app.use("/api/user", userRouter);
app.use("/api/category", categoryRouter);
app.use("/api/file", uploadRouter);
app.use("/api/subcategory", subCategoryRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/address", addressRouter);
app.use("/api/order", orderRouter);

const PORT = 5080 || process.env.PORT;

app.listen(PORT, () => [console.log("Server is running on port:5080")]);
