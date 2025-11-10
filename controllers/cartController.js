import cartProductModel from "../models/cartProductModel.js";
import UserModel from "../models/userModel.js";

export const addToCartItem = async (req, res) => {
  try {
    const userId = req.userId;
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Please provide product Id",
      });
    }

    const checkItemCart = await cartProductModel.findOne({
      userId: userId,
      productId: productId,
    });

    if (checkItemCart) {
      return res.status(400).json({
        success: false,
        message: "This item is already added in cart",
      });
    }

    const cartItem = await cartProductModel.create({
      quantity: 1,
      userId: userId,
      productId: productId,
    });

    const updateCartUser = await UserModel.updateOne(
      { _id: userId },
      {
        $push: {
          shopping_cart: productId,
        },
      }
    );

    return res.status(201).json({
      success: true,
      message: "Cart item added successfully",
      data: cartItem,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const getCartItem = async (req, res) => {
  try {
    const userId = req.userId;

    const cartItem = await cartProductModel
      .find({
        userId: userId,
      }) 
      .populate("productId");

    return res.status(201).json({
      success: true,
      message: "Cart Items fetched successfully",
      data: cartItem,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const updateCartItemQty = async (req, res) => {
  try {
    const userId = req.userId;
    const { _id, qty } = req.body;

    if (!_id || !qty) {
      return res.status(400).json({
        success: false,
        message: "Please provide id and qty",
      });
    }

    const updateCartItem = await cartProductModel.updateOne(
      {
        _id: _id,
      },
      {
        quantity: qty,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Item added successfully",
      data: updateCartItem,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const deleteCartItemQty = async (req, res) => {
  try {
    const userId = req.userId;
    const { _id } = req.body;

    if (!_id) {
      return res.status(400).json({
        success: false,
        message: "Please provide _id for deletion",
      });
    }

    const deleteCartItem = await cartProductModel.deleteOne({
      _id: _id,
      userId: userId,
    });

    return res.status(201).json({
      success: true,
      message: "Cart item removed successfully",
      data: deleteCartItem,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};
