import express from "express";
import Products from "../../models/productSchema/productSchema.js";
import mongoose from "mongoose";

export const addProducts = async (req, res) => {
  const { name, category, details, price, quantity } = req.body; 
  console.log(req.body);

  if (!name || !category || !details || !price) {
    return res.status(400).json({
      success: false,
      message: `All fields (name,category,price,details) are required`,
    });
  } 
  const upimage = req.file.path;
  console.log(upimage);
  const productExist = await Products.findOne({ name });
  if (productExist) {
    return res
      .status(404)
      .json({ success: false, message: "Product already exist" });
  }
  const newProduct = new Products({
    name,
    category,
    details,
    price,
    images: upimage,
    quantity,
  });
  await newProduct.save();
  res.status(200).json({
    success: true,
    message: "Product added successfully",
    data: newProduct,
  });
};

//====================================================editproduct========================================

export const editProduct = async (req, res) => {

  const id = req.params.id;
  const { name, category, details, images, price, quantity } = req.body;
  
  const editedProduct = await Products.findByIdAndUpdate(
    id,
    { $set: { name, category, details, images, price, quantity } },
    { new: true } 
  );
  if (!editedProduct) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found" });
  }
  console.log(editedProduct);

  return res.status(200).json({
    success: true,
    message: "Product updated successfully",
    data: editedProduct,
  });
};

//==========================================================delete product===============================

export const deleteProduct = async (req, res) => {
  const { productsId } = req.body;

  if (!productsId || !mongoose.Types.ObjectId.isValid(productsId)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid or missing productsId" });
  }
  const deletedProduct = await Products.findByIdAndDelete(productsId);

  if (!deletedProduct) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found" });
  }
  res
    .status(200)
    .json({ success: true, message: "Product deleted", data: deleteProduct });
};
