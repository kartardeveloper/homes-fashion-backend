const path = require("path");

const mongoose = require("mongoose");

const { MediaType } = require("./constants");
const { STATIC_FILES_PATH } = require("./../constants");

const mediaSchema = new mongoose.Schema({
  altText: {
    type: String,
    trim: true,
  },
  title: {
    type: String,
    trim: true,
  },
  mediaType: {
    type: String,
    enum: {
      values: Object.values(MediaType),
      message: "{ VALUE } is an invalid media type",
    },
    required: true,
  },
  src: {
    type: String,
    required: [true, "src is required"],
    unique: true,
  },
});

// // virtuals

// mediaSchema.virtual("url").get(function () {
//   return path.join(STATIC_FILES_PATH, this.src);
// });

const Media = mongoose.model("Media", mediaSchema);

module.exports = Media;
