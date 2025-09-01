const jwt = require("jsonwebtoken");

const ApiError = require("./../utils/error");
const { sendOTP, validateOTP } = require("./../utils/twilio");
const { Admin } = require("./../models");
const { createUser, getUserModel } = require("./../utils/user");
const { getValidatedData } = require("./../utils/validation");
const { DEFAULT_USERNAME, SECRET } = require("./../constants");

const authRequired = async function (request, response, next) {
  let token = request.headers.authorization;
  if (token && token.startsWith("Bearer")) {
    token = token.trim().split(" ")[1];
    const tokenData = jwt.verify(token, SECRET, { algorithms: "HS256" });
    if (tokenData?.userId && tokenData?.userType) {
      const Model = getUserModel(tokenData.userType);
      const user = await Model.findById(tokenData.userId);
      request.user = user;
      return next();
    }
  }
  return next(new ApiError(401, "not authenticated"));
};

const roleRequired = function (role) {
  return async function (request, response, next) {
    if (!request.user || !request.user.hasRole(role)) {
      next(new ApiError(403, "unauthorized access"));
    }
    next();
  };
};

const requestOTP = async function (request, response, next) {
  const validatedData = getValidatedData(request);
  const { phone, userType } = validatedData;
  getUserModel(userType);
  await sendOTP(phone);

  return response.status(200).json({ status: "success", data: "OTP sent" });
};

const adminLogin = async function ({ email, password }) {
  const user = await Admin.findOne({ email }).select("+password").exec();
  if (!user || !(await user.validatePassword(password))) {
    throw new ApiError(401, "incorrect email or password");
  }

  user.password = undefined;
  return user;
};

const userLogin = async function ({ phone, secretCode, userType }) {
  if (!(await validateOTP({ code: secretCode, phone: phone }))) {
    throw new ApiError(401, "invalid or expired OTP");
  }

  const Model = getUserModel(userType);
  const user =
    (await Model.findOne({ phone })) ||
    (await createUser(userType, { firstName: DEFAULT_USERNAME, phone: phone }));

  return user;
};

const login = async function (request, response, next) {
  const validatedData = getValidatedData(request);
  const { email, password, phone, secretCode, userType } = validatedData;
  let user;

  if (email && password) {
    user = await adminLogin({ email, password });
  } else if (phone && secretCode) {
    user = await userLogin({ phone, secretCode, userType });
  } else {
    return next(new ApiError(400, "login not allowed"));
  }

  const token = jwt.sign({ userId: user.id, userType: user.role }, SECRET, {
    algorithm: "HS256",
    expiresIn: 60 * 60,
  });

  return response
    .status(200)
    .json({ status: "success", token: token, data: user });
};

module.exports = { authRequired, requestOTP, roleRequired, login };
