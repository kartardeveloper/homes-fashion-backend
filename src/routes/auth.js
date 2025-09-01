const { Router } = require("express");

const { authController } = require("./../controllers");
const { userSchema } = require("./../schemas");

const authRouter = new Router();

authRouter.post(
  "/request-otp",
  userSchema.otpRequestSchema,
  authController.requestOTP
);

authRouter.post("/login", userSchema.loginSchema, authController.login);

module.exports = authRouter;
