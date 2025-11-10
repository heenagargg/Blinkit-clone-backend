import ProductModel from "../models/productModel.js";

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      image,
      category,
      subCategory,
      unit,
      stock,
      price,
      discount,
      description,
      more_details,
    } = req.body;

    if (
      !name ||
      !image[0] ||
      !category[0] ||
      !subCategory[0] ||
      !unit ||
      !price ||
      !description
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter required fields",
      });
    }

    const payload = {
      name,
      image,
      category,
      subCategory,
      unit,
      stock,
      price,
      discount,
      description,
      more_details,
    };

    const newProduct = await ProductModel.create(payload);

    if (!newProduct) {
      return res.status(400).json({
        success: false,
        message: "Failed to add new product",
      });
    }

    return res.status(201).json({
      success: true,
      message: "New product added successfully",
      data: newProduct,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const getProduct = async (req, res) => {
  try {
    let { page, limit, search } = req.body || {};

    if (!page) {
      page = 1;
    }

    if (!limit) {
      limit = 10;
    }

    const skip = (page - 1) * limit;

    const query = search
      ? {
          $text: {
            $search: search,
          },
        }
      : {};

    const [data, totalCount] = await Promise.all([
      ProductModel.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      ProductModel.countDocuments(query),
    ]);

    return res.status(201).json({
      success: true,
      message: "Product data fetched successfully",
      totalCount: totalCount,
      totalNoPage: Math.ceil(totalCount / limit),
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const getProductByCategory = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Please provide category",
      });
    }

    const product = await ProductModel.find({
      category: { $in: id },
    }).limit(15);

    return res.status(201).json({
      success: true,
      message: "Category product list fetched successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const getProductByCategoryAndSubcategory = async (req, res) => {
  try {
    let { categoryId, subCategoryId, page, limit } = req.body;
    // console.log("categoryId:", categoryId);
    // console.log("subCategoryId:", subCategoryId);

    if (!categoryId || !subCategoryId) {
      return res.status(400).json({
        success: false,
        message: "Please provide category and subcategory",
      });
    }

    if (!page) {
      page = 1;
    }

    if (!limit) {
      limit = 10;
    }

    const query = {
      category: { $in: categoryId },
      subCategory: { $in: subCategoryId },
    };

    const skip = (page - 1) * limit;

    const [data, dataCount] = await Promise.all([
      ProductModel.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      ProductModel.countDocuments(query),
    ]);

    return res.status(201).json({
      success: true,
      message: "Product list fetched successfully",
      data: data,
      totalCount: dataCount,
      page: page,
      limit: limit,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const getProductDetails = async (req, res) => {
  try {
    console.log("request------",req.body)
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Please provide product id ",
      });
    }

    const product = await ProductModel.findOne({ _id: productId });

    return res.status(201).json({
      success: true,
      message: "Product details fetched successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const updateProductDetails = async (req, res) => {
  try {
    const { _id } = req.body;

    if (!_id) {
      return res.status(400).json({
        success: false,
        message: "Please provide id for updating product details",
      });
    }

    const updateProduct = await ProductModel.updateOne(
      { _id: _id },
      {
        ...req.body,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Product details updated successfully",
      data: updateProduct,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const deleteProductDetails = async (req, res) => {
  try {
    const { _id } = req.body;

    if (!_id) {
      return res.status(400).json({
        success: false,
        message: "Please provide id for deletion",
      });
    }

    const deleteProduct = await ProductModel.deleteOne({ _id: _id });

    return res.status(201).json({
      success: true,
      message: "Product deleted successfully",
      data: deleteProduct,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const searchProduct = async (req, res) => {
  try {
    let { search, page, limit } = req.body;

    if (!page) {
      page = 1;
    }

    if (!limit) {
      limit = 10;
    }

    const query = search
      ? {
          $text: {
            $search: search,
          },
        }
      : {};

    const skip = (page - 1) * limit;

    const [data, dataCount] = await Promise.all([
      ProductModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("category subCategory"),
      ProductModel.countDocuments(query),
    ]);

    return res.status(201).json({
      success: true,
      message: "Searched product data fetched successfully",
      data: data,
      totalCount: dataCount,
      totalPage: Math.ceil(dataCount / limit),
      page: page,
      limit: limit,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};
