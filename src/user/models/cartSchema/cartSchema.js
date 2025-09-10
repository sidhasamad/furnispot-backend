// import { required } from "joi";
import mongoose from "mongoose";

const cartSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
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
          default: 1,
        },
     
      },
    ],
  },
  { timestamps: true }
);

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
