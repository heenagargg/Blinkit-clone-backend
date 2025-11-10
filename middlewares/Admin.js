import UserModel from "../models/userModel.js";

const admin = async (req, res, next) => {
  try {
    const userId = req.userId;

    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role !== "ADMIN") {
      return res.status(400).json({
        success: false,
        message: "Permission denied",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Permission denied",
    });
  }
};

export default admin;
