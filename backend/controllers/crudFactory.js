const mongoose = require("mongoose");
const { asyncHandler, sendSuccess, AppError } = require("../utils/apiResponse");

const buildSearchQuery = (search, searchFields) => {
  if (!search || !searchFields.length) return {};
  const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  return { $or: searchFields.map((field) => ({ [field]: regex })) };
};

const createCrudController = (
  Model,
  {
    resourceName = "Resource",
    searchFields = ["title", "name"],
    populate = "",
    publicFilter = {},
    defaultSort = { createdAt: -1 },
  } = {}
) => {
  const list = (isAdmin = false) =>
    asyncHandler(async (req, res) => {
      const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
      const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
      const skip = (page - 1) * limit;

      const filter = isAdmin ? {} : { ...publicFilter };
      if (req.query.category && req.query.category !== "All") {
        filter.category = req.query.category;
      }
      if (req.query.featured === "true") {
        filter.isFeatured = true;
      }
      if (isAdmin && req.query.status) {
        if (req.query.status === "active") filter.isActive = true;
        else if (req.query.status === "inactive") filter.isActive = false;
        else if (req.query.status === "published") {
          if (Model.schema.path("status")) filter.status = "published";
          else filter.isPublished = true;
        } else if (req.query.status === "draft") {
          if (Model.schema.path("status")) filter.status = "draft";
          else filter.isPublished = false;
        }
      }

      const searchQuery = buildSearchQuery(req.query.search, searchFields);
      const finalQuery = Object.keys(searchQuery).length ? { ...filter, ...searchQuery } : filter;

      let query = Model.find(finalQuery).sort(defaultSort).skip(skip).limit(limit);
      if (populate) query = query.populate(populate);

      const [items, total] = await Promise.all([query.lean(), Model.countDocuments(finalQuery)]);

      return sendSuccess(res, {
        message: `${resourceName} list fetched`,
        data: items,
        meta: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
      });
    });

  const getOne = (isAdmin = false) =>
    asyncHandler(async (req, res) => {
      const { idOrSlug } = req.params;
      const baseFilter = isAdmin ? {} : { ...publicFilter };
      const lookup = mongoose.Types.ObjectId.isValid(idOrSlug)
        ? { _id: idOrSlug, ...baseFilter }
        : { slug: idOrSlug.toLowerCase(), ...baseFilter };

      let query = Model.findOne(lookup);
      if (populate) query = query.populate(populate);
      const doc = await query.lean();

      if (!doc) {
        throw new AppError(`${resourceName} not found`, 404);
      }

      return sendSuccess(res, { message: `${resourceName} fetched`, data: doc });
    });

  const create = asyncHandler(async (req, res) => {
    const doc = await Model.create(req.body);
    return sendSuccess(res, { status: 201, message: `${resourceName} created`, data: doc });
  });

  const update = asyncHandler(async (req, res) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) {
      throw new AppError(`${resourceName} not found`, 404);
    }
    return sendSuccess(res, { message: `${resourceName} updated`, data: doc });
  });

  const remove = asyncHandler(async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) {
      throw new AppError(`${resourceName} not found`, 404);
    }
    return sendSuccess(res, { message: `${resourceName} deleted`, data: { id: doc._id } });
  });

  const togglePublish = asyncHandler(async (req, res) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) {
      throw new AppError(`${resourceName} not found`, 404);
    }
    if (typeof doc.isPublished === "boolean") {
      doc.isPublished = !doc.isPublished;
    } else if (typeof doc.isActive === "boolean") {
      doc.isActive = !doc.isActive;
    } else if (doc.status === "published" || doc.status === "draft") {
      doc.status = doc.status === "published" ? "draft" : "published";
      if (doc.status === "published" && !doc.publishedAt) {
        doc.publishedAt = new Date();
      }
    }
    await doc.save();
    return sendSuccess(res, { message: `${resourceName} status updated`, data: doc });
  });

  return {
    listPublic: list(false),
    listAdmin: list(true),
    getPublicOne: getOne(false),
    getAdminOne: getOne(true),
    create,
    update,
    remove,
    togglePublish,
  };
};

module.exports = createCrudController;
