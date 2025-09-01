const mongoose = require("mongoose");

const ApiError = require("./../utils/error");
const { QueryBuilder } = require("./../utils/database");
const { getValidatedData } = require("./../utils/validation");

const AsyncFunction = async function () {}.constructor;

class DocumentFactory {
  constructor(Model) {
    if (!Model || !(Model.prototype instanceof mongoose.Model)) {
      throw new Error("invalid model");
    }

    this.Model = Model;
    this.modelName = this.Model.modelName;
  }

  async runHook(hooks, context = {}) {
    if (!hooks || (Array.isArray(hooks) && hooks.length === 0)) return;

    const hooksArray = Array.isArray(hooks) ? hooks : [hooks];

    for (const hook of hooksArray) {
      if (hook instanceof AsyncFunction) {
        await hook(context);
      } else if (typeof hook === "function") {
        hook(context);
      } else {
        throw new Error("invalid hook function");
      }
    }
  }

  validateDocumentId(documentId) {
    if (documentId && !mongoose.isValidObjectId(documentId)) {
      throw new ApiError(400, `invalid ${this.modelName.toLowerCase()} id`);
    }
  }

  validateDocument(document) {
    // if (!document || (Array.isArray(document) && document.length === 0)) {
    if (!document) {
      throw new ApiError(404, `${this.modelName.toLowerCase()} not found`);
    }
  }

  sanitizeRequestData(requestData) {
    const invalidValues = [undefined, null, ""];
    return Object.fromEntries(
      Object.keys(this.Model.schema.paths)
        .filter(
          (fieldName) =>
            !["_id", "__v"].includes(fieldName) &&
            requestData?.hasOwnProperty(fieldName) &&
            !invalidValues.includes(requestData?.[fieldName])
        )
        .map((fieldName) => [fieldName, requestData[fieldName]])
    );
  }

  get({ populateOptions = null, searchIn = null } = {}) {
    return async (request, response, next) => {
      const validatedData = getValidatedData(request);
      const requestData = this.sanitizeRequestData(validatedData);
      const {
        exclude: excludeFilters,
        id: documentId,
        search: searchTerm,
        sortBy,
        sortDir: sortDirection,
      } = validatedData;

      this.validateDocumentId(documentId);
      const query = documentId
        ? this.Model.findById(documentId)
        : this.Model.find();

      const qb = new QueryBuilder(query);

      documentId
        ? qb.populate(populateOptions)
        : qb
            .filter(requestData, excludeFilters)
            .search(searchTerm, searchIn)
            .populate(populateOptions)
            .sort(sortBy, sortDirection)
            .paginate(validatedData);

      const document = await query;

      this.validateDocument(document);

      return response.status(200).json({
        status: "success",
        data: document,
        pagination: qb.paginationData,
      });
    };
  }

  createOne({ beforeSave = null, afterSave = null } = {}) {
    return async (request, response, next) => {
      const validatedData = getValidatedData(request);
      const documentDetails = this.sanitizeRequestData(validatedData);

      if (beforeSave) {
        await this.runHook(beforeSave, {
          request,
          validatedData,
          documentDetails,
        });
      }

      const document = new this.Model(documentDetails);
      await document.save();

      if (afterSave) {
        await this.runHook(afterSave, { request, validatedData, document });
      }

      response.status(201).json({
        status: "success",
        data: document,
      });
    };
  }

  updateOne({ beforeUpdate = null, afterUpdate = null } = {}) {
    return async (request, response, next) => {
      const validatedData = getValidatedData(request);
      const documentId = validatedData.id;
      this.validateDocumentId(documentId);
      const documentDetails = this.sanitizeRequestData(validatedData);

      if (beforeUpdate) {
        await this.runHook(beforeUpdate, {
          request,
          validatedData,
          documentDetails,
        });
      }

      const document = await this.Model.findById(documentId);

      this.validateDocument(document);

      document.set(documentDetails);
      await document.save();

      if (afterUpdate) {
        await this.runHook(afterUpdate, { request, validatedData, document });
      }
      response.status(200).json({
        status: "success",
        data: document,
      });
    };
  }

  deleteOne({ beforeDelete = null, afterDelete = null } = {}) {
    return async (request, response, next) => {
      const validatedData = getValidatedData(request);
      const documentId = validatedData.id;
      this.validateDocumentId(documentId);

      if (beforeDelete) {
        await this.runHook(beforeDelete, { request, validatedData });
      }

      const document = await this.Model.findByIdAndDelete(documentId);

      this.validateDocument(document);

      if (afterDelete) {
        await this.runHook(afterDelete, { request, validatedData });
      }
      response.status(204).json({
        status: "success",
        data: null,
      });
    };
  }
}

module.exports = DocumentFactory;
