import jwt from "jsonwebtoken";
import UserModel from "../models/userModel.js";

const SECRET_KEY_REFRESH_TOKEN = process.env.SECRET_KEY_REFRESH_TOKEN;

const generateRefreshToken = async (userId) => {
  const token = await jwt.sign({ id: userId }, SECRET_KEY_REFRESH_TOKEN, {
    expiresIn: "7d",
  });

  const updateRefreshTokenUser=await UserModel.updateOne({_id:userId},{
    refresh_token:token
  })
  return token;
};

export default generateRefreshToken;
