import User from "../models/User.js";
import { StatusCodes } from "http-status-codes";
import { NotFoundError } from "../errors/customErrors.js";
import { BadRequestError } from "../errors/customErrors.js";
import { UnauthenticatedError } from "../errors/customErrors.js";
import createTokenUser from "../utils/createTokenUser.js";
import { attachCookiesToResponse } from "../utils/jwt.js";
import checkPermissions from "../utils/checkPermissions.js";
import dayjs from "dayjs";
import cloudinary from "cloudinary";
import { promises as fs } from "fs";
const getAllUsers = async (req, res) => {
  const users = await User.find({
    role: { $in: ["user", "coache", "userpro"] },
  }).select("-password");
  res.status(StatusCodes.OK).json({ users });
};

const getApplicationStats = async (req, res) => {
  let monthlyApplications = await User.aggregate([
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        count: { $sum: 1 },
      },
    },
    {
      $sort: { "_id.year": -1, "_id.month": -1 },
    },
    {
      $limit: 6, // Limit to the last 6 months
    },
  ]);
  monthlyApplications = monthlyApplications
    .map((item) => {
      const {
        _id: { year, month },
        count,
      } = item;
      const date = dayjs()
        .month(month - 1)
        .year(year)
        .format("MMM YY");
      return { date, count };
    })
    .reverse();
  res.status(StatusCodes.OK).json({ monthlyApplications });
};
const getSingleUser = async (req, res) => {
  const user = await User.findOne({ _id: req.params.id }).select("-password");
  if (!user) {
    throw new NotFoundError(`No user with id: ${req.params.id}`);
  }
  checkPermissions(req.user, user._id);
  res.status(StatusCodes.OK).json({ user });
};

const showCurrentUser = async (req, res) => {
  const user = await User.findOne({ _id: req.user.userId });
  res.status(StatusCodes.OK).json({ user });
};
const deleteUser = async (req, res) => {
  const user = await User.findOneAndDelete({ _id: req.user.userId });
  res.status(StatusCodes.OK).json({ msg: "Success! Account removed." });
};
const updateUser = async (req, res) => {
  const newUser={...req.body}
  delete newUser.password;

  if(req.file){
      const response=await cloudinary.v2.uploader.upload(req.file.path)
      await fs.unlink(req.file.path)
      newUser.avatar=response.secure_url
      newUser.avatarPublicId=response.public_id
  }
  const updatedUser=await User.findByIdAndUpdate(req.user.userId,newUser)
  if(req.file && updatedUser.avatarPublicId){
      await cloudinary.v2.uploader.destroy(updatedUser.avatarPublicId)
  }
  res.status(StatusCodes.OK).json({msg:'get update user',user:updatedUser})

};
const updateUserFromAdmin = async (req, res) => {
  const { status } = req.body;

  let role;
  let statuus;
  if (status) {
    role = "coache";
    statuus = true;
  } else {
    role = "user";
    statuus = false; // Update the role to whatever the default role should be if status is false
  }

  const user = await User.findOneAndUpdate(
    { _id: req.params.id },
    { role, status: statuus }, // Update the role based on the status
    { new: true, runValidators: true }
  );

  if (!user) {
    return res.status(StatusCodes.NOT_FOUND).json({ error: "User not found" });
  }
  res.status(StatusCodes.OK).json({ user });
};

const deleteUserFromAdmin = async (req, res) => {
  const user = await User.findOneAndDelete({ _id: req.params.id });
  if (!user) {
    return res.status(StatusCodes.NOT_FOUND).json({ error: "User not found" });
  }
  res.status(StatusCodes.OK).json({ msg: "User deleted successfully" });
};
const updateUserPassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  if (!oldPassword || !newPassword) {
    throw new BadRequestError("Please provide both values");
  }
  const user = await User.findOne({ _id: req.user.userId });

  const isPasswordCorrect = await user.comparePassword(oldPassword);
  if (!isPasswordCorrect) {
    throw new UnauthenticatedError("Invalid credentials");
  }
  user.password = newPassword;

  await user.save();
  res.status(StatusCodes.OK).json({ msg: "Success! Password Updated" });
};

const upgradeUser = async (req, res) => {
  const {
    addressLine,
    address,
    wilaya,
    city,
    paymentMethod,
    house,
    codePostal,
    teamPlan,
  } = req.body;
  const user = await User.findOne({ _id: req.user.userId });
  user.role = "userpro";
  user.teamPlan = teamPlan;
  user.addressLine = addressLine;
  user.address = address;
  user.wilaya = wilaya;
  user.city = city;
  user.paymentMethod = paymentMethod;
  user.house = house;
  user.codePostal = codePostal;

  await user.save();

  res.status(200).send({ message: "User role upgraded to userpro" });
};

export {
  getAllUsers,
  getSingleUser,
  getApplicationStats,
  showCurrentUser,
  upgradeUser,
  updateUserFromAdmin,
  deleteUserFromAdmin,
  updateUserPassword,
  updateUser,
  deleteUser,
};
