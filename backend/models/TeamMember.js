const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Member name is required"], trim: true, maxlength: 120 },
    role: { type: String, required: [true, "Role is required"], trim: true, maxlength: 120 },
    department: { type: String, trim: true, default: "Creative & Strategy" },
    bio: { type: String, trim: true, default: "" },
    photo: { type: String, trim: true, default: "" },
    socialLinks: {
      linkedin: { type: String, trim: true, default: "" },
      instagram: { type: String, trim: true, default: "" },
    },
    order: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isPlaceholder: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TeamMember", teamMemberSchema);
