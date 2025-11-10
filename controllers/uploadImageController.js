import uploadImageCloudinary from "../utils/uploadImageCloudinary.js";

const uploadImage = async (req, res) => {
  try {
    const file = req.file;
    const uploadImage = await uploadImageCloudinary(file);

    return res.status(201).json({
      success: true,
      message: "Image uploaded successfully",
      data: uploadImage,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || error,
    });
  }
};

export default uploadImage;
