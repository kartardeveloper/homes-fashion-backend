const mongoose = require("mongoose");
const validator = require("validator");

const baseUser = function ({
  requireEmail = false,
  requirePhone = false,
} = {}) {
  return {
    active: {
      type: Boolean,
      default: true,
      select: false,
    },
    avatar: { type: mongoose.Schema.Types.ObjectId, ref: "Media" },
    dateOfBirth: { type: Date },
    email: {
      type: String,
      required: requireEmail,
      trim: true,
      lowercase: true,
      unique: true,
      validate: [validator.isEmail, "invalid email"],
    },
    firstName: {
      type: String,
      required: [true, "firstName is required"],
      trim: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "rather not say", "other"],
    },
    lastName: { type: String, trim: true },
    phone: {
      type: String,
      unique: true,
      required: requirePhone,
      validate: {
        validator: (value) =>
          validator.isMobilePhone(value, "en-IN", { strictMode: true }),
        message: (props) => `phone ${props.value} is invalid`,
      },
    },
  };
};

module.exports = baseUser;
