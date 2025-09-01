const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, collectionController } = require("./../controllers");
const { collectionSchema } = require("./../schemas");
const productRouter = require("./product");

const collectionRouter = new Router();

collectionRouter.use("/{:collectionId}/products", productRouter);

collectionRouter.get(
  "/{:collectionId}",
  collectionSchema.getCollection,
  collectionController.getCollection
);

// protect all the routes below this middleware
collectionRouter.use(
  authController.authRequired,
  authController.roleRequired(UserRole.ADMIN)
);

collectionRouter.post(
  "/",
  collectionSchema.createCollection,
  collectionController.addCollection
);
collectionRouter.patch(
  "/:collectionId",
  collectionSchema.updateCollection,
  collectionController.updateCollection
);
collectionRouter.delete(
  "/:collectionId",
  collectionSchema.deleteCollection,
  collectionController.deleteCollection
);

module.exports = collectionRouter;
