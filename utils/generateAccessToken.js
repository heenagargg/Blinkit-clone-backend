import jwt from "jsonwebtoken";
const SECRET_KEY_ACCESS_TOKEN = process.env.SECRET_KEY_ACCESS_TOKEN;

const generateAccessToken = async (userId) => {
  const token = await jwt.sign({ id: userId }, SECRET_KEY_ACCESS_TOKEN, {
    expiresIn: "5h",
  });
  return token;
};

export default generateAccessToken;