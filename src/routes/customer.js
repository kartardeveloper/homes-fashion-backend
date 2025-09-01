const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, customerController } = require("./../controllers");
const { customerSchema } = require("./../schemas");
const bookingRouter = require("./booking");

const customerRouter = new Router();

customerRouter.use("/{:customerId}/bookings", bookingRouter);

// protect all the routes below this middleware
customerRouter.use(
  authController.authRequired,
  authController.roleRequired([UserRole.ADMIN, UserRole.CUSTOMER])
);

customerRouter.get(
  "/{:customerId}",
  customerSchema.getCustomer,
  customerController.getCustomer
);

customerRouter.patch(
  "/{:customerId}",
  customerSchema.updateCustomer,
  customerController.updateCustomer
);

customerRouter.delete(
  "/{:customerId}",
  customerSchema.deleteCustomer,
  customerController.deleteCustomer
);

module.exports = customerRouter;
