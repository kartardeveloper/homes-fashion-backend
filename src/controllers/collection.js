const DocumentFactory = require("./handler");
const { Collection, Product } = require("./../models");

const document = new DocumentFactory(Collection);

const attachCollectionId = async function ({ validatedData, document }) {
  const { products } = validatedData;
  const documentId = document._id || document.id;

  if (Array.isArray(products) && products.length > 0) {
    await Product.updateMany(
      { _id: { $in: products }, collections: { $ne: documentId } },
      { $addToSet: { collections: documentId } }
    );
  }
};

const detachCollectionId = async function ({ validatedData, document }) {
  if (!validatedData?.detach) {
    return;
  }
  const { products } = validatedData;
  const documentId = document?._id || document?.id;

  if (Array.isArray(products) && products.length > 0) {
    await Product.updateMany(
      { _id: { $in: products } },
      { $pull: { collections: documentId } }
    );
  }
};

const getCollection = document.get({ searchIn: ["title", "description"] });
const addCollection = document.createOne({ afterSave: attachCollectionId });
const updateCollection = document.updateOne({
  afterUpdate: [attachCollectionId, detachCollectionId],
});
const deleteCollection = document.deleteOne();

module.exports = {
  addCollection,
  getCollection,
  updateCollection,
  deleteCollection,
};
