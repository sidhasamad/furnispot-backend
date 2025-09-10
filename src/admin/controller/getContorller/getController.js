import Products from "../../models/productSchema/productSchema.js";
import mongoose from "mongoose";

export const getProducts = async (req, res) => {
  try {
    let { page = 1, limit = Products } = req.query;
    page = parseInt(page, 15);
    limit = parseInt(limit, Products);

    const skip = (page - 1) * limit;
    const products = await Products.find().skip(skip).limit(limit);
    const totalProducts = await Products.countDocuments();
    const totalPages = Math.ceil(totalProducts / limit);
    if (!products || products.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "no products found" });
    }

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        totalProducts,
        currentPage: page,
        totalPages,
        hasNextPage: skip + products.length < totalProducts,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "server error", error });
  }
};

//=================================================details=============================================

export const getProductsId = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: true, message: "Invalid product id" });
    }

    const product = await Products.findById(id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "server error", error: error.message });
  }
};
