const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, partnerController } = require("./../controllers");
const { partnerSchema } = require("./../schemas");
const bookingRouter = require("./booking");

const partnerRouter = new Router();

partnerRouter.use("/{:partnerId}/appointments", bookingRouter);

// protect all the routes below this middleware
partnerRouter.use(authController.authRequired);

partnerRouter.get(
  "/{:partnerId}",
  authController.roleRequired([UserRole.ADMIN, UserRole.PARTNER]),
  partnerSchema.getPartner,
  partnerController.getPartner
);

partnerRouter.patch(
  "/{:partnerId}",
  authController.roleRequired([UserRole.ADMIN, UserRole.PARTNER]),
  partnerSchema.updatePartner,
  partnerController.updatePartner
);

partnerRouter.delete(
  "/{:partnerId}",
  authController.roleRequired(UserRole.ADMIN),
  partnerSchema.deletePartner,
  partnerController.deletePartner
);

module.exports = partnerRouter;
