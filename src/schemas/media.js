const { checkSchema } = require("express-validator");

const paginationSchema = require("./pagination");
const { MediaType } = require("./../models/constants");
const MulterUploader = require("./../utils/multer");
const sortingSchema = require("./sorting");

const mediaUploader = new MulterUploader({
  maxFiles: 20,
  allowedTypes: ["image", "video"],
});

const media = mediaUploader.upload.fields([{ name: "media", maxCount: 10 }]);

const getMedia = checkSchema(
  {
    mediaId: {
      in: ["params", "query"],
      optional: true,
      isMongoId: { errorMessage: "invalid media id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.mediaId || req.query?.mediaId || value;
        },
      },
    },
    mediaType: {
      optional: true,
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(MediaType)],
        errorMessage: "invalid mediaType",
      },
    },
    ...paginationSchema,
    ...sortingSchema,
  },
  ["query"]
);

const createMedia = [
  media,
  checkSchema(
    {
      media: {
        customSanitizer: {
          options: (value, { req, location, path }) => {
            const media = req.files?.media;
            return media?.length > 0 ? media : undefined;
          },
        },
      },
    },
    ["body"]
  ),
];

const updateMedia = checkSchema(
  {
    altText: {
      optional: true,
      isString: true,
      trim: true,
    },
    mediaId: {
      in: ["params", "body"],
      notEmpty: {
        errorMessage: "media id is required",
      },
      isMongoId: { errorMessage: "invalid media id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.mediaId || req.body?.mediaId || value;
        },
      },
    },
    title: {
      optional: true,
      isString: true,
      trim: true,
    },
  },
  ["body"]
);

const deleteMedia = checkSchema(
  {
    mediaId: {
      in: ["params", "query"],
      notEmpty: {
        errorMessage: "media id is required",
      },
      isMongoId: { errorMessage: "invalid media id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.mediaId || req.query?.mediaId || value;
        },
      },
    },
  },
  ["query"]
);

module.exports = {
  createMedia,
  deleteMedia,
  getMedia,
  updateMedia,
};
