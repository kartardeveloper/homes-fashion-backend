const DocumentFactory = require("./handler");
const { Media } = require("./../models");

const document = new DocumentFactory(Media);

const getMedia = document.get();

const addMedia = async (request, response, next) => {
  const media = request.body?.media;
  if (Array.isArray(media)) {
    const documents = await Media.insertMany(media);
    return response.status(201).json({ status: "success", data: documents });
  }

  const document = await Media(media).save();

  response.status(201).json({
    status: "success",
    data: document,
  });
};

const updateMedia = document.updateOne();
const deleteMedia = document.deleteOne();

module.exports = {
  addMedia,
  getMedia,
  updateMedia,
  deleteMedia,
};
