import { Router } from "express";
import { addSubCategory, deleteSubCategory, getSubCategory, updateSubCategory } from "../controllers/SubCategoryController.js";
import auth from "../middlewares/auth.js";

const subCategoryRouter = Router();

subCategoryRouter.post("/create",auth,addSubCategory)
subCategoryRouter.get("/get",auth,getSubCategory)
subCategoryRouter.put("/update",auth,updateSubCategory)
subCategoryRouter.delete("/delete",auth,deleteSubCategory)

export default subCategoryRouter;
