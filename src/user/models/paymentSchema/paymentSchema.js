// import { required } from "joi";
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  razorpay_order_id: {
    type: String,
    required: true,
  },
  razorpay_payment_id: {
    type: String,
    required: true,
  },
  razorpay_signature: {
    type: String,
    required: true,
  },
  amount: {
    type: String,
    required: true,
  },
  currency: {
    type: String,
    default: "INR",
  },
  status: {
    type: String,
    default: "created",
  },
  purchaseDate: {
    type: String,
    default: Date.now,
  },
  address: {
    type: String,
  },
});
const PaymentSchema = mongoose.model("payment", paymentSchema);
export default PaymentSchema;
