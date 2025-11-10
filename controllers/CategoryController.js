import CategoryModel from "../models/categoryModel.js";
import ProductModel from "../models/productModel.js";
import SubCategoryModel from "../models/subCategory.js";

export const AddCategory = async (req, res) => {
  try {
    const { name, image } = req.body;

    if (!name || !image) {
      return res.status(400).json({
        success: false,
        message: "Name and Image are required",
      });
    }

    const payload = {
      name,
      image,
    };

    const newCategory = await CategoryModel.create(payload);

    if (!newCategory) {
      return res.status(400).json({
        success: false,
        message: "Failed to add category",
      });
    }

    return res.status(201).json({
      success: true,
      message: "New category added successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const getCategory = async (req, res) => {
  try {
    const categoriesData = await CategoryModel.find();

    // if(!categoriesData){
    //     return res.status(400).json({
    //         success:false,
    //         message:"No Category found"
    //     })
    // }

    return res.status(201).json({
      success: true,
      message: "Categories data fetched successfully",
      data: categoriesData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { _id, name, image } = req.body; // _id : categoryId

    const updatedCategory = await CategoryModel.findByIdAndUpdate(
      _id,
      {
        name,
        image,
      },
      {
        new: true,
      }
    );

    if (!updatedCategory) {
      return res.status(400).json({
        success: false,
        message: "Failed to update this category",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Category updated successfully",
      data: updatedCategory,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { _id } = req.body;

    const checkSubCategory = await SubCategoryModel.find({
      category: {
        $in: [_id],
      },
    }).countDocuments();

    const checkProduct = await ProductModel.find({
      category: {
        $in: [_id],
      },
    }).countDocuments();

    if (checkSubCategory > 0 || checkProduct > 0) {
      return res.status(400).json({
        success: false,
        message: "Unable to delete it as this category is already in use.",
      });
    }

    const deletedCategory = await CategoryModel.deleteOne({
      _id: _id,
    });

    if (!deletedCategory.acknowledged) {
      return res.status(400).json({
        success: false,
        message: "Failed to delete this category",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

