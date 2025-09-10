import mongoose from "mongoose";

const orderSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserSchema",
      required: true,
    },
    products: [
      {
        productsId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Products",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          default: 1,
        },
        price: {
          type: Number,
          required: true,
        },
      },
    ],
    payment_status: {
      type: String,
      status: ["pending", "fulfilled", "error"],
    },
    paymentMethod: {
      type: String,
      enum: ["COD", "Credit Card", "UPI"],
    },
    Total_Amount: {
      type: Number,
      required: true,
    },
    Customer_Name: {
      type: String,
    },
    Address: {
      type: String,
    },
    State: {
      type: String,
    },
    Pincode: {
      type: Number,
    },
    Contact: {
      type: Number,
    },
  },
  { timestamp: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
