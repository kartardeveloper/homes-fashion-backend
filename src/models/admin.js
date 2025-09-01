const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");

const baseUser = require("./user");
const { userPlugin } = require("./plugins");
const { UserRole } = require("./constants");
const { SALT_ROUNDS } = require("./../constants");

const adminSchema = new mongoose.Schema({
  ...baseUser({ requireEmail: true }),
  password: {
    type: String,
    required: [true, "password is required"],
    trim: true,
    minLength: 8,
    maxLength: 16,
    validate: [validator.isStrongPassword, "password is weak"],
    select: false,
  },
  role: {
    type: String,
    enum: [UserRole.ADMIN],
    required: true,
    default: UserRole.ADMIN,
  },
});

// plugins
adminSchema.plugin(userPlugin.filterActivePlugin);
adminSchema.plugin(userPlugin.generateNamePlugin);
adminSchema.plugin(userPlugin.hasRolePlugin);
adminSchema.plugin(userPlugin.validatePasswordPlugin);

// middlewares/hooks

adminSchema.pre("save", function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  // password hashing
  bcrypt
    .hash(this.password, SALT_ROUNDS)
    .then((hash) => {
      this.password = hash;
      next();
    })
    .catch((err) => {
      if (err) {
        return next(err);
      }
    });
});

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
