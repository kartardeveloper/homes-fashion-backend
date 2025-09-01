const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, productController } = require("./../controllers");
const { productSchema } = require("./../schemas");
const categoryRouter = require("./category");

const productRouter = new Router({ mergeParams: true });

productRouter.use("/{:productId}/categories", categoryRouter);

productRouter.get(
  "/{:productId}",
  productSchema.getProduct,
  productController.getProduct
);

// protect all the routes below this middleware
productRouter.use(
  authController.authRequired,
  authController.roleRequired(UserRole.ADMIN)
);

productRouter.post(
  "/",
  productSchema.createProduct,
  productController.addProduct
);
productRouter.patch(
  "/:productId",
  productSchema.updateProduct,
  productController.updateProduct
);
productRouter.delete(
  "/:productId",
  productSchema.deleteProduct,
  productController.deleteProduct
);

module.exports = productRouter;
