const ApiError = require("./error");
const { UserRole } = require("./../models/constants");
const { Admin, Cart, Customer, Partner } = require("./../models");

const MODEL_MAP = {
  [UserRole.ADMIN]: Admin,
  [UserRole.CUSTOMER]: Customer,
  [UserRole.PARTNER]: Partner,
};

const getUserCart = async function (value, { req, location, path }) {
  const cart = await Cart.findOne({ customer: req.user.id });
  if (!cart) throw new ApiError(404, "cart is empty");
  return cart?.id;
};

function getUserModel(userType) {
  const model = MODEL_MAP[userType?.toLowerCase()];
  if (!model) {
    throw new ApiError(400, "Invalid user type");
  }
  return model;
}

async function createUser(userType, userDetails) {
  const Model = getUserModel(userType);
  const user = new Model(userDetails);
  await user.save();
  if (userType === UserRole.CUSTOMER) {
    // attach cart
    await new Cart({ customer: user.id }).save();
  }

  return user;
}

function validateRequestUser(requestField) {
  return function (value, { req, location, path }) {
    const userId =
      req.body?.[requestField] ||
      req.params?.[requestField] ||
      req.query?.[requestField];

    if (req.user.role === UserRole.CUSTOMER) {
      if (userId && userId !== req.user.id) {
        throw new ApiError(403, "unauthorized access");
      }

      return req.user.id;
    }

    if (req.user.role === UserRole.ADMIN) {
      return userId || value;
    }
  };
}
module.exports = { getUserCart, getUserModel, createUser, validateRequestUser };
