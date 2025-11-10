import { Router } from "express";
import {
  forgotPassowrd,
  getUserDetails,
  login,
  logout,
  refreshToken,
  register,
  resetPassword,
  updateUserDetails,
  uploadAvatar,
  verifyEmail,
  verifyForgotPasswordOtp,
} from "../controllers/UserController.js";
import auth from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";

const userRouter = Router();

userRouter.post("/register", register);
userRouter.post("/verify-email", verifyEmail);
userRouter.post("/login", login);
userRouter.post("/logout", auth, logout);
userRouter.put("/upload-avatar", auth, upload.single("avatar"), uploadAvatar);
userRouter.put("/update-user", auth, updateUserDetails);
userRouter.post("/forgot-password", forgotPassowrd);
userRouter.post("/verify-forgot-password-otp", verifyForgotPasswordOtp);
userRouter.post("/reset-password", resetPassword);
userRouter.post("/refresh-token", refreshToken);
userRouter.get("/user-details", auth, getUserDetails);

export default userRouter;
