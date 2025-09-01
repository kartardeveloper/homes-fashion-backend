const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, cartController } = require("./../controllers");
const { cartSchema } = require("./../schemas");

const cartRouter = new Router({ mergeParams: true });

// protect all the routes below this middleware

cartRouter.use(
  authController.authRequired,
  authController.roleRequired(UserRole.CUSTOMER)
);

cartRouter.get("/", cartSchema.getCart, cartController.getCart);
cartRouter.post("/", cartSchema.addToCart, cartController.addToCart);

cartRouter.patch(
  "/:itemId",
  cartSchema.updateCartItem,
  cartController.updateCartItem
);

cartRouter.delete(
  "/:itemId",
  cartSchema.deleteCartItem,
  cartController.deleteCartItem
);

module.exports = cartRouter;
