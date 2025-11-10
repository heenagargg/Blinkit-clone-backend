import { Router } from "express";
import { AddCategory, deleteCategory, getCategory, updateCategory } from "../controllers/CategoryController.js";
import auth from "../middlewares/auth.js";

const categoryRouter = Router();

categoryRouter.post("/add-category",auth,AddCategory)
categoryRouter.get("/get",getCategory)
categoryRouter.put("/update",auth,updateCategory)
categoryRouter.delete("/delete",auth,deleteCategory)

export default categoryRouter;
