import UserSchema from "../../models/userSchema.js";
import { comparePassword, hashPassword } from "../../../../utilis/bycript.js";
import { generateToken } from "../../../../utilis/jwt.js";
// import { generateToken } from '../../../../utilis/jwt.js';

export const userRegister = async (req, res) => {
  const { name, email, password, role } = req.body;
  console.log("hello");
  const existUser = await UserSchema.findOne({ email });
  if (existUser) {
    return res
      .status(400)
      .json({ success: false, message: `email already exist` });
  }
  const hashedPassword = await hashPassword(password);
  const newUSer = new UserSchema({
    name,
    email,
    password: hashedPassword,
    role: role || "user",
  });
  await newUSer.save();

  return res
    .status(201)
    .json({ message: "User registered successfully", data: newUSer });
};

// =================================================================================

export const loginHandler = async (req, res) => {
  const { email, password } = req.body;
  // console.log("hheyy",req.body);

  const existUser = await UserSchema.findOne({ email });

  if (!existUser) {
    return res
      .status(404)
      .json({ success: false, message: "User doesnot exist. Please register" });
  }
  const passwordValidation = await comparePassword(
    password,
    existUser.password
  );
  if (!passwordValidation) {
    return res
      .status(400)
      .json({ success: false, message: "Password does not match" });
  }

  if (existUser.isBlocked) {
    return res
      .status(400)
      .json({ success: false, message: "User is blocked,contact admin" });
  }

  const token = generateToken(existUser._id);

  if (existUser.role === "admin") {
    return res
      .status(200)
      .json({
        success: true,
        message: `admin logged successfully`,
        data: existUser,
        token,
      });
  }
  if (existUser.isBlocked === true) {
    return res
      .status(400)
      .json({ success: true, message: `user is blocked,contact admin` });
  }

  res.cookie("token", token, {
    httpOnly: true,
    secure: false, 
    maxAge: 24*60*60*60*60
    // sameSite: 'None'
  });

  return res.status(200).json({
    success: true,
    message: "Login successfully",
    data: existUser,
    token,
  });
};
