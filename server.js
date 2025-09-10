import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import router from "./src/user/Router/userRouter/userRouter.js";
import Adminrouter from "./src/admin/router/adminRouter.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,
  })
);
app.use(cookieParser());

async function main() {
  try {
    mongoose.connect(
      "mongodb+srv://sidhaasamad:9OJk43Qri19Ks2Tu@sidha.xn4ea.mongodb.net/furnispot?retryWrites=true&w=majority&authSource=admin"
    );
    console.log("connection successful");
  } catch (error) {
    console.log("Error:", error);
  }
}
main();

app.get("/", (req, res) => {
  res.json({ message: "welcome to the API!" });
});

app.use("/api", router);
app.use("/api", Adminrouter);

app.listen(3001, () => {
  console.log("server is running");
});
