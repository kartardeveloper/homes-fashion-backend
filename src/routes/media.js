const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, mediaController } = require("./../controllers");
const { mediaSchema } = require("./../schemas");

const mediaRouter = new Router();

mediaRouter.get("/{:mediaId}", mediaSchema.getMedia, mediaController.getMedia);

// protect all the routes below this middleware
mediaRouter.use(
  authController.authRequired,
  authController.roleRequired(UserRole.ADMIN)
);

mediaRouter.post("/", mediaSchema.createMedia, mediaController.addMedia);
mediaRouter.patch(
  "/:mediaId",
  mediaSchema.updateMedia,
  mediaController.updateMedia
);
mediaRouter.delete(
  "/:mediaId",
  mediaSchema.deleteMedia,
  mediaController.deleteMedia
);

module.exports = mediaRouter;
