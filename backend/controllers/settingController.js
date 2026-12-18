const Setting = require("../models/Setting");
const { asyncHandler, sendSuccess } = require("../utils/apiResponse");

const getSettings = asyncHandler(async (_req, res) => {
  let settings = await Setting.findOne({ key: "global" }).lean();
  if (!settings) {
    settings = await Setting.create({ key: "global" });
  }
  return sendSuccess(res, { message: "Settings fetched", data: settings });
});

const updateSettings = asyncHandler(async (req, res) => {
  const payload = { ...req.body, key: "global" };
  delete payload._id;

  const settings = await Setting.findOneAndUpdate(
    { key: "global" },
    { $set: payload },
    { new: true, upsert: true, runValidators: true }
  );

  return sendSuccess(res, { message: "Settings updated successfully", data: settings });
});

module.exports = { getSettings, updateSettings };
