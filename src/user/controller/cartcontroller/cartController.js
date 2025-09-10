import mongoose from "mongoose";
import UserSchema from "../../models/userSchema.js";
import Products from "../../../admin/models/productSchema/productSchema.js";
import Cart from "../../models/cartSchema/cartSchema.js";

export const addToCart = async (req, res) => {
  const id = req.user
  console.log("id in cookies", id)
  const userId = req.params.userId;

  const { productsId,quantity } = req.body;

  console.log(userId);

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(404).json({ success: false, message: "user is invalid" });
  }
  
    if (!mongoose.Types.ObjectId.isValid(productsId)){
      return res
        .status(404)
        .json({ success: false, message: "product is invalid" });
    }

  const specificUser = await UserSchema.findById(userId);
  if (!specificUser)
    return res.status(404).json({ success: false, message: "user not found" });

  const specificProduct = await Products.findById(productsId);
  if (!specificProduct)
    return res
      .status(404)
      .json({ success: false, message: "product not found" });

  let specificCart = await Cart.findOne({ userId });
  console.log(specificCart);

  if (!specificCart) {
    specificCart = new Cart({ userId, products: [{ productsId, quantity }] });
    specificUser.cart = specificCart._id;
  } else {
    const existingProduct = specificCart.products.find(
      (product) => product.productsId.toString() === productsId
    );
    console.log("exist",existingProduct);

    if (existingProduct) {
      return res
        .status(404)
        .json({ icon: "success", message: `product already exists in cart` });
    }else{
      specificCart.products.push({productsId,quantity})
    }
  }
  await specificUser.save();
  await specificCart.save();

  return res.status(200).json({
    success: true,
    message: `item added to the cart`,
    data: specificProduct,
  });
};

//=====================================fectching cart======================================

export const getCart = async (req, res) => {
  const userId = req.params.id;
  console.log(userId);

  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(400).json({ success: false, message: `user is invalid` });

  const cart = await Cart.findOne({ userId }).populate("products.productsId");

  if (!cart) {
    return res.status(404).json({ success: false, message: "cat not found" });
  }

  return res.status(200).json({
    success: true,
    message: `cart fetched successfully`,
    data: cart,
  });
};

//=======================================remove cart==========================

export const removeFromCart = async (req, res) => {
  console.log("req.body", req.body)
  const userId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(404).json({ success: false, message: `user invalid` });

  const { productsId } = req.body;
  if (!mongoose.Types.ObjectId.isValid(productsId))
    return res.status(404).json({ success: false, message: `product invalid` });

  const user = await UserSchema.findById(userId);
  if (!user) {
    return res.status(404).json({ success: false, message: "user not found" });
  }

  const cart = await Cart.findOne({ userId });
  if (!cart) {
    return res.status(404).json({ success: false, message: "cart not found" });
  }

  console.log("cart", cart.products)

  // const indexOfElement = cart.products.findIndex((item) => item.productsId.toString() === productsId.toString()
  const indexOfElement = cart.products.some(item => item.productsId.toString() === productsId.toString());
  // );

  console.log("cart Products", indexOfElement)

  if (indexOfElement === -1)
    return res
      .status(404)
      .json({ success: false, message: "product not found in the cart" });

  cart.products.splice(indexOfElement, 1);

  await cart.save();
  await user.save();

  console.log("Cart after removal:", cart);

  return res.status(200).json({
    success: true,
    message: "product removed from cart",
    data: cart,
  });
};

// export const removeFromCart = async (req, res) => {

// }

//======================================================quantity======================================

export const incrementQuantity = async (req, res) => {
  const userId = req.params.id;
  const { productsId } = req.body;
  console.log("productidinc",productsId);
  

  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(404).json({ success: false, message: `user not valid` });

  if (!mongoose.Types.ObjectId.isValid(productsId))
    return res
      .status(404)
      .json({ success: false, message: `product not valid` });

  const user = await UserSchema.findById(userId);
  console.log("hy", user);

  if (!user)
    return res.status(404).json({ success: false, message: `user not found` });

  const cart = await Cart.findOne({ userId });

  if (!cart)
    return res.status(404).json({ success: false, message: `cart not found` });

  const currentProduct = await cart.products.find(
    (item) => item.productsId.toString() === productsId
  );

  if (!currentProduct) {
    return res
      .status(404)
      .json({ success: false, message: "product not found" });
  } else {
    currentProduct.quantity += 1;
  }
  await cart.save();
  return res
    .status(200)
    .json({ success: true, message: `quantity incremented`, data: cart });
};

//===================================decrement==========================================

export const decrementQuantity = async (req, res) => {
  const userId = req.params.id;
  const { productsId } = req.body;

  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(404).json({ success: false, messaage: "user not valid" });

  if (!mongoose.Types.ObjectId.isValid(productsId))
    return res
      .status(404)
      .json({ success: false, messaage: `product not valid` });

  const user = await UserSchema.findById(userId);
  if (!user)
    return res.status(404).json({ success: false, message: `user not found` });

  const cart = await Cart.findOne({ userId });
  if (!cart) {
    return res.status(404).json({ success: false, messaage: `cart not found` });
  }

  const product = await cart.products.find(
    (item) => item.productsId.toString() === productsId
  );

  if (!product) {
    return res
      .status(404)
      .json({ success: false, messaage: `product not found` });
  } else if (product.quantity <= 1) {
    product.quantity = 1;
  } else {
    product.quantity -= 1;
  }
  await cart.save();
  return res
    .status(200)
    .json({ success: true, messaage: `quantity decreamse`, data: cart });
};
