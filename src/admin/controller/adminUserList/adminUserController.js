import mongoose from "mongoose";
import UserSchema from "../../../user/models/userSchema.js";
import Cart from "../../../user/models/cartSchema/cartSchema.js";

export const getAllUser = async (req, res) => {
  try {
    let { page = 1, limit = UserSchema } = req.query;
    page = parseInt(page, 10);
    limit = parseInt(limit, UserSchema);

    const skip = (page - 1) * limit;
    const users = await UserSchema.find().skip(skip).limit(limit);
    const totalUsers = await UserSchema.countDocuments();
    if (!users || users.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "no users found" });
    }

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
      pagination: {
        totalUsers,
        currentPage: page,
        totalPages: Math.ceil(totalUsers / limit),
        hasNextPage: skip + users.length < totalUsers,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ success: false, message: `Server error: ${error.message}` });
  }
};

//=========================================================================

export const getUserId = async (req, res) => {
  const userId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(404).json({ success: false, message: `user invalid` });

  try {
    const specificUser = await UserSchema.findById(userId);
    if (!specificUser) {
      return res
        .status(404)
        .json({ success: false, message: `user not found` });
    }

    return res.status(200).json({
      success: true,
      message: `user fetched successfully`,
      data: specificUser,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: `server error` });
  }
};

//========================================================removeuser===================================================

export const removeUser = async (req, res) => {
  const userId = req.params.id;
  console.log(userId);
  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(404).json({ success: false, message: `user invalid` });

  const specificUser = await UserSchema.findByIdAndDelete(userId);
  if (!specificUser)
    return res.status(404).json({ success: false, message: `user not found` });

  return res.status(200).json({
    success: true,
    message: "`user deleted successfully",
    data: specificUser,
  });
};

//=====================================================block and unblock================================================

export const blockAndUnblockUser = async (req, res) => {
  const userId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(404).json({ success: false, message: `user not found` });

  const user = await UserSchema.findById(userId);
  if (!user)
    return res.status(404).json({ success: false, message: `invalid user` });

  user.isBlocked = !user.isBlocked;
  await user.save();

  const action = user.isBlocked ? "Blocked" : "unblocked";
  console.log(action);
  return res
    .status(200)
    .json({ success: true, message: `user ${action}`, data: user });
};

//===============================================================================

export const getSpecificcart = async (req, res) => {
  const userId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userId))
    return res.status(404).json({ success: false, message: `user invalid` });

  const specifiCart = await Cart.findOne({
    userId: new mongoose.Types.ObjectId(userId),
  }).populate('products.productsId','images name category details price')
  
  if (!specifiCart)
    return res.status(404).json({
      success: false,
      message: `cart has no products / cart is missing`,
    });

  return res.status(200).json({
    success: true,
    message: `cart fetched successfully`,
    data: specifiCart,
  });
};
