const fs = require("fs");
const path = require("path");

const multer = require("multer");

const ApiError = require("./error");
const { STATIC_FILES_PATH } = require("./../constants");

class MulterUploader {
  constructor({ fileSize = null, maxFiles = null, allowedTypes = null } = {}) {
    this.fileSize =
      typeof fileSize === "number" && fileSize > 0 ? fileSize : 2 * 1024 * 1024;

    this.maxFiles =
      typeof maxFiles === "number" && Number.isInteger(maxFiles) && maxFiles > 0
        ? maxFiles
        : 1;

    this.allowedTypes =
      Array.isArray(allowedTypes) &&
      allowedTypes.every((t) => typeof t === "string")
        ? allowedTypes
        : ["image"];

    this.upload = multer({
      storage: this.getStorage(),
      fileFilter: this.getFileFilter(this.allowedTypes),
      limits: {
        fileSize,
        files: maxFiles,
      },
    });
  }

  generateAdditionalInfo(file) {
    const { name, ext } = path.parse(file.originalname);
    const sanitizedBaseName = name.trim().replace(/\s+/g, "-").toLowerCase();
    const fileExtension = ext.toLowerCase();
    const timestamp = Date.now();

    const fileName = `${sanitizedBaseName}-${timestamp}${fileExtension}`;
    const altText = sanitizedBaseName;
    const title = sanitizedBaseName;
    const folder = file.folderName?.trim().replace(/\\/g, "/");
    const src = path.posix.join("/", folder, fileName);

    return { altText, fileName, title, src };
  }

  getDestinationFolder(file) {
    const mediaFolders = [
      { type: "image", folder: "images" },
      { type: "video", folder: "videos" },
      { type: "audio", folder: "audios" },
    ];
    const media = mediaFolders.find(({ type }) =>
      file.mimetype.startsWith(type)
    );
    const folder = media ? media.folder : "documents"; // default folder for PDFs, docs, etc.
    const directoryPath = path.join(STATIC_FILES_PATH, folder);
    if (!fs.existsSync(directoryPath)) {
      fs.mkdirSync(directoryPath, { recursive: true });
    }
    file.folderName = folder;
    file.mediaType = media.type;
    return directoryPath;
  }

  getStorage() {
    return multer.diskStorage({
      destination: (req, file, cb) => {
        const destination = this.getDestinationFolder(file);
        cb(null, destination);
      },
      filename: (req, file, cb) => {
        const additionalInfo = this.generateAdditionalInfo(file);
        Object.assign(file, additionalInfo);
        console.log(Object.entries(file));
        cb(null, additionalInfo.fileName);
      },
    });
  }

  getFileFilter(allowedTypes) {
    return (req, file, callback) => {
      const allowed = allowedTypes.some((type) =>
        file.mimetype.startsWith(type)
      );
      if (allowed) {
        callback(null, true);
      } else {
        callback(
          new ApiError(
            400,
            `invalid media type. allowed types: ${allowedTypes.join(", ")}`
          ),
          false
        );
      }
    };
  }
}

module.exports = MulterUploader;
