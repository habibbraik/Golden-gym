import mongoose from "mongoose";
// import validator from "validator";
import bcrypt from "bcryptjs";
import { TEAM_PLAN } from "../utils/constants.js";
const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide name"],
      minlength: 3,
      maxlength: 50,
    },
    lastName: {
      type: String,
      required: [true, "Please provide last name"],
      minlength: 3,
      maxlength: 50,
    },
    phoneNumber: {
      type: Number,
      required: [true, "Please provide phone number"],
      minlength: 3,
      maxlength: 13,
    },
    email: String,
    // unique: true,
    // required: [true, 'Please provide email'],
    // validate: {
    //   validator: validator.isEmail,
    //   message: 'Please provide valid email',
    // },

    password: {
      type: String,
      required: [true, "Please provide password"],
      minlength: 6,
    },
    status: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: ["admin", "user", "coache", "userpro"],
      default: "user",
    },
    addressLine: {
      type: String,
      required: function () {
        return this.role === "userpro";
      },
    },
    address: {
      type: String,
      required: function () {
        return this.role === "userpro";
      },
    },
    wilaya: {
      type: String,
      required: function () {
        return this.role === "userpro";
      },
    },
    city: {
      type: String,
      required: function () {
        return this.role === "userpro";
      },
    },
    paymentMethod: {
      type: String,
      required: function () {
        return this.role === "userpro";
      },
    },
    codePostal: {
      type: String,
      required: function () {
        return this.role === "userpro";
      },
    },
    teamPlan: {
      type: String,
      enum: Object.values(TEAM_PLAN),
      default: function () {
        return this.role === "userpro" ? TEAM_PLAN.BODYBUILDING : undefined;
      },
      required: function () {
        return this.role === "userpro";
      },
    },
    avatar: String,
    avatarPublicId: String,
  },
  {
    timestamps: true,
  }
);

UserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.comparePassword = async function (canditatePassword) {
  const isMatch = await bcrypt.compare(canditatePassword, this.password);
  return isMatch;
};
export default mongoose.model("User", UserSchema);
