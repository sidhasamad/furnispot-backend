import mongoose from "mongoose";
import Order from "../../models/orderSchema/orderSchema.js";
import Cart from "../../models/cartSchema/cartSchema.js";
import UserSchema from "../../models/userSchema.js";

export const getOrders = async (req, res) => {
  const userId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userId))
    return res
      .status(400)
      .json({ success: false, message: `user is not valid` });

  const order = await Order.find({ userId }).populate("products.productsId");
  if (!order || !order.length)
    return res.status(404).json({ success: false, message: `order not found` });

  return res
    .status(200)
    .json({ succes: true, message: `order fetched successfully` });
};

//==============================================================================================================

export const addToOrders = async (req, res) => {
  const userId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userId))
    return res
      .status(404)
      .json({ succes: false, message: `user is not valid` });

  const { Address, mobile, email, fullName } = req.body;

  console.log("Address:", Address);
  console.log("mobile:", mobile);
  console.log("email:", email);
  console.log("fullName:", fullName);

  const user = await UserSchema.findById(userId);
  if (!user)
    return res
      .status(404)
      .json({ succes: false, message: `user is not found` });

  const cart = await Cart.findOne({ userId }).populate("products.productsId");
  console.log("Cart Data:", cart);
  

  if (!cart)
    return res.status(404).json({ succes: false, message: "cart not found" });

  const totalAmount = cart.products.reduce(
    (acc, curr) => acc + curr.productsId.price * curr.quantity,
    0
  );
  console.log("totalamunt",totalAmount);
  
  const newOrder = new Order({
    userId: userId,
    products: cart.products.map((item) => ({
      productsId: item.productsId,
      quantity: item.quantity,
      price: item.productsId.price,
    })),
    Total_Amount: totalAmount,
    Address,
    mobile,
    email,
    fullName,
    orderDate: new Date(),
    payment_status: "pending",
    paymentMethod: req.body.paymentMethod || "COD",
  });

  await newOrder.save();

  cart.products = [];
  await cart.save();

  return res
    .status(200)
    .json({ succcess: true, message: `order successfull`, data: newOrder });
};
