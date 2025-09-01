const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, orderController } = require("./../controllers");
const { orderSchema } = require("./../schemas");

const orderRouter = new Router();

// protect all the routes below this middleware
orderRouter.use(authController.authRequired);

orderRouter.get(
  "/{:orderId}",
  authController.roleRequired([UserRole.ADMIN, UserRole.CUSTOMER]),
  orderSchema.getOrder,
  orderController.getOrder
);

orderRouter.post(
  "/checkout",
  authController.roleRequired([UserRole.CUSTOMER]),
  orderController.checkoutOrder
);

orderRouter.use(authController.roleRequired([UserRole.ADMIN]));

orderRouter.patch(
  "/{:orderId}",
  orderSchema.updateOrder,
  orderController.updateOrder
);

orderRouter.delete(
  "/{:orderId}",
  orderSchema.deleteOrder,
  orderController.deleteOrder
);

module.exports = orderRouter;
