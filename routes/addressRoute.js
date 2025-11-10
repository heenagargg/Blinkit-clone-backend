import { Router } from "express";
import auth from "../middlewares/auth.js";
import {
  addAddress,
  deleteAddress,
  getAddress,
  updateAddress,
} from "../controllers/addressController.js";

const addressRouter = Router();

addressRouter.post("/create", auth, addAddress);
addressRouter.get("/get", auth, getAddress);
addressRouter.put("/update", auth, updateAddress);
addressRouter.delete("/disable", auth, deleteAddress);

export default addressRouter;
