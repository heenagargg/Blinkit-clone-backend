import SubCategoryModel from "../models/subCategory.js";

export const addSubCategory = async (req, res) => {
  try {
    const { name, image, category } = req.body;

    if (!name && !image && !category[0]) {
      // if all three are missing then it sets to true
      return res.status(400).json({
        success: false,
        message: "Please provide all the details",
      });
    }

    const payload = {
      name,
      image,
      category,
    };

    const newCategory = await SubCategoryModel.create(payload);

    if (!newCategory) {
      return res.status(400).json({
        success: false,
        message: "Failed to create new Subcategory",
      });
    }

    return res.status(201).json({
      success: true,
      message: "New subcategory created successfully",
      data: newCategory,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const getSubCategory = async (req, res) => {
  try {
    const data = await SubCategoryModel.find()
      .sort({ createdAt: -1 })
      .populate("category"); // 1 : ascending , -1 : descending

    // if (!data) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "No Subcategory found",
    //   });
    // }

    return res.status(201).json({
      success: true,
      message: "Subcategoried fetched successfully",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const updateSubCategory = async (req, res) => {
  try {
    const { _id, name, image, category } = req.body;

    const data = await SubCategoryModel.findById(_id);

    if (!data) {
      return res.status(400).json({
        success: false,
        message: "No data found for this id",
      });
    }

    const updatedSubCategory = await SubCategoryModel.findByIdAndUpdate(
      _id,
      {
        name,
        image,
        category,
      },
      { new: true }
    );

    if (!updateSubCategory) {
      return res.status(400).json({
        success: false,
        message: "Failed to update the subcategory",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Subcategory updated successfully",
      data: updatedSubCategory,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const deleteSubCategory = async (req, res) => {
  try {
    const { _id } = req.body;

    const deletedSubcategory = await SubCategoryModel.findByIdAndDelete(_id);

    if (!deletedSubcategory) {
      return res.status(400).json({
        success: false,
        message: "Failed to delete this subcategory",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Sub category deleted successfully",
      data: deletedSubcategory,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};
