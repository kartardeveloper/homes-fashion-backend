const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, bookingController } = require("./../controllers");
const { bookingSchema } = require("./../schemas");

const bookingRouter = new Router({ mergeParams: true });

bookingRouter.post("/payment-confirmation", bookingController.scheduleBooking);

// protect all the routes below this middleware

bookingRouter.use(authController.authRequired);

bookingRouter.get(
  "/{:bookingId}",
  bookingSchema.getBooking,
  bookingController.getBooking
);

bookingRouter.use(authController.roleRequired(UserRole.ADMIN));

bookingRouter.patch(
  "/:bookingId",
  bookingSchema.updateBooking,
  bookingController.updateBooking
);

bookingRouter.delete(
  "/:bookingId",
  bookingSchema.deleteBooking,
  bookingController.deleteBooking
);

module.exports = bookingRouter;
