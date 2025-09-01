const mongoose = require("mongoose");

async function validateDocument(documentId, model, path, doc) {
  const err = new mongoose.Error.ValidationError(doc);

  if (!mongoose.Types.ObjectId.isValid(documentId)) {
    err.addError(
      path,
      new mongoose.Error.ValidatorError({
        message: `Invalid ObjectId for "${path}"`,
        path,
        value: documentId,
      })
    );
    throw err;
  }

  const exists = await mongoose.model(model).exists({ _id: documentId });
  if (!exists) {
    err.addError(
      path,
      new mongoose.Error.ValidatorError({
        message: `${model} with ID ${documentId} does not exist`,
        path,
        value: documentId,
      })
    );
    throw err;
  }
}

module.exports = { validateDocument };
