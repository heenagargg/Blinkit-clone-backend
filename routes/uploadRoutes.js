import { Router } from "express";
import uploadImage from "../controllers/uploadImageController.js";
import auth from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";

const uploadRouter = Router();

uploadRouter.post("/upload", auth,upload.single("image"), uploadImage);

export default uploadRouter;
