const { checkSchema, oneOf } = require("express-validator");

const adminLoginSchema = checkSchema(
  {
    email: {
      isString: true,
      trim: true,
      notEmpty: {
        errorMessage: "email and password required!",
      },
      isEmail: {
        errorMessage: "invalid email",
      },
    },
    password: {
      isString: true,
      trim: true,
      notEmpty: {
        errorMessage: "email and password required!",
      },
      isStrongPassword: {
        options: {
          minLength: 8,
          minLowercase: 1,
          minUppercase: 1,
          minNumbers: 1,
          minSymbols: 1,
        },
        errorMessage:
          "password must be at least 8 characters long and contain at least one lowercase letter, one uppercase letter, one number, and one symbol.",
      },
    },
    userType: {
      notEmpty: {
        errorMessage: "userType is required!",
      },
      isString: true,
      trim: true,
      isIn: {
        options: [["admin"]],
        errorMessage: "invalid userType",
      },
    },
  },
  ["body"]
);

const userLoginSchema = checkSchema(
  {
    phone: {
      isString: true,
      trim: true,
      notEmpty: {
        errorMessage: "phone is required!",
      },
      isMobilePhone: {
        // options: { locale: "en-IN", strictMode: true },
        errorMessage: "invalid phone",
      },
    },
    secretCode: {
      isNumeric: true,
      trim: true,
      notEmpty: {
        errorMessage: "otp is required!",
      },
    },
    userType: {
      notEmpty: {
        errorMessage: "userType is required!",
      },
      isString: true,
      trim: true,
      isIn: {
        options: [["customer", "partner"]],
        errorMessage: "invalid userType",
      },
    },
  },
  ["body"]
);

const otpRequestSchema = checkSchema(
  {
    phone: {
      isString: true,
      trim: true,
      notEmpty: {
        errorMessage: "phone is required!",
      },
      isMobilePhone: {
        // options: { locale: "en-IN", strictMode: true },
        errorMessage: "invalid phone",
      },
    },
    userType: {
      notEmpty: {
        errorMessage: "userType is required!",
      },
      isString: true,
      trim: true,
      isIn: {
        options: [["customer", "partner"]],
        errorMessage: "invalid userType",
      },
    },
  },
  ["body"]
);

const loginSchema = oneOf([adminLoginSchema, userLoginSchema]);

module.exports = { loginSchema, otpRequestSchema };
