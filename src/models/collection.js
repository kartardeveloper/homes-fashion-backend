const mongoose = require("mongoose");

const { slugGeneratorPlugin } = require("./plugins");

const collectionSchema = new mongoose.Schema({
  description: {
    type: String,
    trim: true,
  },
  featuredImage: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Media",
  },
  slug: { type: String, unique: true },
  title: {
    type: String,
    required: [true, "title is required"],
    trim: true,
    unique: true,
  },
});

// plugins
collectionSchema.plugin(slugGeneratorPlugin, {
  source: "title",
  slugField: "slug",
});

// virtuals

collectionSchema.virtual("products", {
  ref: "Product",
  localField: "_id",
  foreignField: "collections",
});

collectionSchema.virtual("productsCount", {
  ref: "Product",
  localField: "_id",
  foreignField: "collections",
  count: true,
});

// middlewares/hooks

collectionSchema.pre(/^find/, function (next) {
  this.populate("featuredImage").populate("productsCount");
  next();
});

const Collection = mongoose.model("Collection", collectionSchema);

module.exports = Collection;
