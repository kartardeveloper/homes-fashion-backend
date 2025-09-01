const mongoose = require("mongoose");

const { slugGeneratorPlugin } = require("./plugins");

const categorySchema = new mongoose.Schema({
  description: {
    type: String,
    trim: true,
  },
  title: {
    type: String,
    required: [true, "title is required"],
    trim: true,
    unique: true,
  },
  slug: { type: String, unique: true },
});

// plugins
categorySchema.plugin(slugGeneratorPlugin, {
  source: "title",
  slugField: "slug",
});

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;
