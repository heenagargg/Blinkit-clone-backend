import jwt from "jsonwebtoken";

const SECRET_KEY_ACCESS_TOKEN = process.env.SECRET_KEY_ACCESS_TOKEN;

const auth = async (req, res, next) => {
  try {
    const token =
      req.cookies?.accessToken || req?.headers?.authorization?.split(" ")[1];
    // console.log("token", token);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token Not Found",
      });
    }

    const decode = await jwt.verify(token, SECRET_KEY_ACCESS_TOKEN);
    // console.log("decode",decode)
    if (!decode) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    req.userId = decode.id;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export default auth;
