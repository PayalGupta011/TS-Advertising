const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const createCrudController = require("../controllers/crudFactory");

const buildResourceRouter = (Model, options = {}) => {
  const router = express.Router();
  const ctrl = createCrudController(Model, options);

  // Admin routes first so '/admin/all' is never matched by '/:idOrSlug'
  router.get("/admin/all", protect, ctrl.listAdmin);
  router.get("/admin/:idOrSlug", protect, ctrl.getAdminOne);
  router.post("/", protect, ctrl.create);
  router.put("/:id", protect, ctrl.update);
  router.patch("/:id/toggle", protect, ctrl.togglePublish);
  router.delete("/:id", protect, ctrl.remove);

  // Public routes
  router.get("/", ctrl.listPublic);
  router.get("/:idOrSlug", ctrl.getPublicOne);

  return router;
};

module.exports = buildResourceRouter;
