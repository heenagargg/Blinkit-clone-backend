import { Router } from "express";
import {
  createProduct,
  deleteProductDetails,
  getProduct,
  getProductByCategory,
  getProductByCategoryAndSubcategory,
  getProductDetails,
  searchProduct,
  updateProductDetails,
} from "../controllers/productController.js";
import auth from "../middlewares/auth.js";
import admin from "../middlewares/Admin.js";

const productRouter = Router();

productRouter.post("/create", auth, admin, createProduct);
productRouter.get("/get", getProduct);
productRouter.post("/get-product-by-category", getProductByCategory);
productRouter.post("/get-product-by-category-and-subcategory",getProductByCategoryAndSubcategory);
productRouter.post("/get-product-details", getProductDetails);
productRouter.put("/update-product-details", auth, admin, updateProductDetails);
productRouter.delete("/delete-product", auth, admin, deleteProductDetails);
productRouter.post("/search-product", searchProduct);

export default productRouter;
