import AddressModel from "../models/addressModel.js";
import UserModel from "../models/userModel.js";

export const addAddress = async (req, res) => {
  try {
    const userId = req.userId; //middleware
    const { address_line, city, state, pincode, country, mobile } = req.body;

    const payload = {
      address_line,
      city,
      state,
      pincode,
      country,
      mobile,
      userId: userId,
    };

    const newAddress = await AddressModel.create(payload);

    if (!newAddress) {
      return res.status(400).json({
        success: false,
        message: "Failed to add new address",
      });
    }

    const addUserAddressId = await UserModel.findByIdAndUpdate(userId, {
      $push: {
        address_details: newAddress._id,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Address added successfully",
      data: newAddress,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const getAddress = async (req, res) => {
  try {
    const userId = req.userId; // auth middleware

    const data = await AddressModel.find({ userId: userId }).sort({
      createdAt: -1,
    });

    return res.status(201).json({
      success: true,
      message: "Address fetched successfully",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const updateAddress = async (req, res) => {
  try {
    const userId = req.userId; //midddleware
    const { _id, address_line, city, state, country, pincode, mobile } =
      req.body;

    const updateAddress = await AddressModel.updateOne(
      { _id: _id, userId: userId },
      {
        address_line,
        city,
        state,
        country,
        pincode,
        mobile,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Address updated successfully",
      data: updateAddress,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const userId = req.userId; //middleware
    const { _id } = req.body;

    const disableAddress = await AddressModel.updateOne(
      { _id: _id, userId: userId },
      {
        status: false,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Address removes successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};
