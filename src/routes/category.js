const { Router } = require("express");

const { UserRole } = require("./../models/constants");
const { authController, categoryController } = require("./../controllers");
const { categorySchema } = require("./../schemas");

const categoryRouter = new Router({ mergeParams: true });

categoryRouter.get(
  "/{:categoryId}",
  categorySchema.getCategory,
  categoryController.getCategory
);

// protect all the routes below this middleware
categoryRouter.use(
  authController.authRequired,
  authController.roleRequired(UserRole.ADMIN)
);

categoryRouter.post(
  "/",
  categorySchema.createCategory,
  categoryController.addCategory
);
categoryRouter.patch(
  "/:categoryId",
  categorySchema.updateCategory,
  categoryController.updateCategory
);
categoryRouter.delete(
  "/:categoryId",
  categorySchema.deleteCategory,
  categoryController.deleteCategory
);

module.exports = categoryRouter;
