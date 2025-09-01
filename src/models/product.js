const mongoose = require("mongoose");

const { ProductStatus } = require("./constants");
const { slugGeneratorPlugin } = require("./plugins");

const productSchema = new mongoose.Schema({
  available: {
    type: Boolean,
    required: true,
    default: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  collections: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection",
    },
  ],
  description: {
    type: String,
    trim: true,
  },
  featuredImage: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Media",
  },
  media: [{ type: mongoose.Schema.Types.ObjectId, ref: "Media" }],
  price: { type: Number, required: [true, "price is required"] },
  priceCompare: Number,
  slug: { type: String, unique: true },
  status: {
    type: String,
    enum: {
      values: Object.values(ProductStatus),
      message: `{VALUE} not supported`,
    },
    required: true,
    default: ProductStatus.ACTIVE,
  },
  tags: {
    type: [String],
  },
  title: {
    type: String,
    required: [true, "title is required"],
    trim: true,
  },
});

// plugins

productSchema.plugin(slugGeneratorPlugin, {
  source: "title",
  slugField: "slug",
});

// middlewares/hooks

productSchema.pre(/^find/, function (next) {
  this.populate("category").populate("featuredImage").populate("media");

  next();
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
