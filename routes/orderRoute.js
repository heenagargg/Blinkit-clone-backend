import { Router } from "express";
import auth from "../middlewares/auth.js";
import {
  cashOnDeliveryOrder,
  getOrderDetails,
  paymentController,
  verifyPayment,
  webhookStripe,
} from "../controllers/orderController.js";

const orderRouter = Router();

orderRouter.post("/cash-on-delivery", auth, cashOnDeliveryOrder);
orderRouter.post("/checkout", auth, paymentController);
orderRouter.post("/verify-payment", auth, verifyPayment);
orderRouter.post("/webhook", webhookStripe);
orderRouter.get("/order-list", auth, getOrderDetails);

export default orderRouter;
