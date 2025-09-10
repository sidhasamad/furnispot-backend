import mongoose from "mongoose";
import razorpay from "../../../../config/razorpay.js";
import Cart from "../../models/cartSchema/cartSchema.js";
import crypto from "crypto";
import UserSchema from "../../models/userSchema.js";
import Order from "../../models/orderSchema/orderSchema.js";
import PaymentSchema from "../../models/paymentSchema/paymentSchema.js";
// import { log } from "console";

export const createOrder = async (req, res) => {
  try {
    const userId = req.user;
    // console.log("user", userId)
    if (!mongoose.Types.ObjectId.isValid(userId._id))
      return res
        .status(404)
        .json({ success: false, message: `user not valid` });

    const { currency, Address, pincode, place, phone, name } = req.body;
    console.log("addddd",Address);
    

    // console.log(req.body);

    const cart = await Cart.findOne({ userId }).populate("products.productsId");
    console.log("Cart Data:", JSON.stringify(cart, null, 2));

    if (!cart)
      return res.status(404).json({ success: false, message: `cart is empty` });

    const totalAmount = cart.products.reduce(
      (acc, cur) => acc + cur.productsId.price * cur.quantity,
      0
    );
    // console.log("amount",totalAmount);
    

    if (totalAmount < 1) {
      return res
        .status(400)
        .json({
          success: false,
          message: "minimum amount should be alteast 1",
        });
    }

    const amountInPaise = Math.round(totalAmount * 100);
    if (amountInPaise < 100) {
      return res.status(400).json({
        success: false,
        message: "Minimum order amount should be at least ₹1",
      });
    }

    // const reciept = `receipt_${Date.now()}`;

    const options = {
      amount: amountInPaise,
      currency,
      Address
    };

    try {
      const order = await razorpay.orders.create(options);
      // console.log("order", order);

      if (!order) {
        return res
          .status(404)
          .json({ success: false, message: `order not found` });
      }

      res.status(200).json({
        success: true,
        message: `payment order created successfully`,
        data: order,
      });
    } catch (error) {
      console.log(error);
    }
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: `failed to create order ${err}` });
  }
};

export const paymentVarification = async (req, res) => {

  const {
    razorpay_payment_id,
    razorpay_order_id,
    razorpay_signature,
    Address,
    pincode,
    place,
  } = req.body;
  console.log("adress",Address);
  console.log("req body", req.body);

  const userId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(404).json({ success: false, message: `user not valid` });

  const cart = await Cart.findOne({ userId }).populate("products.productsId");
  if (!cart)
    return res.status(404).json({ success: false, message: `cart is empty` });

  const totalAmount = cart.products.reduce(
    (acc, curr) => acc + curr.productsId.price * curr.quantity,
    0
  );
  if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
    return res
      .status(404)
      .json({ success: false, message: `payment verification failed` });
  }
  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.KEY_SECRET)
    .update(body.toString())
    .digest("hex");

  const isAuthentic = expectedSignature === razorpay_signature;
  console.log("hello", isAuthentic)

  if (isAuthentic) {
    const order = new Order({
      userId,
      products: cart.products.map((item) => ({
          productsId: item.productsId._id,  // Assuming item.productsId is populated with the product object
          quantity: item.quantity,
          price: item.productsId.price,  // Make sure you are getting price from product
      })),
      Total_Amount: totalAmount,
      // paymentMethod: paymentMethod,    // Make sure you are passing this from frontend or somewhere
      // Customer_Name: customerName,     // You need to get this from frontend input
      Address: Address,                // Same for address
      // State: state,                     // Get state from frontend
      // Pincode: pincode,                 // Get pincode from frontend
      // Contact: contact                  // Get contact from frontend
  });
  

    await order.save();
    
    await Cart.deleteOne({ userId });
    res.status(200).json({
      success: true,
      message: `payment done successfully`,
    });
  } else {
    return res
      .status(404)
      .json({ success: false, message: `razor pay signature doest match` });
  }
};
