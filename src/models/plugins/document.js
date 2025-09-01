const mongoose = require("mongoose");

const { validateDocument } = require("./../../utils/document");

function detectRefPaths(schema) {
  const refPaths = [];

  schema.eachPath((pathname, schematype) => {
    const { instance, options } = schematype;

    const isSingleRef = instance === "ObjectId" && options?.ref;
    const isArrayOfRefs =
      instance === "Array" &&
      Array.isArray(options.type) &&
      typeof options.type[0] === "object" &&
      options.type[0]?.ref &&
      options.type[0]?.type === mongoose.Schema.Types.ObjectId;

    if (!isSingleRef && !isArrayOfRefs) return;

    refPaths.push({
      pathname,
      model: isSingleRef ? options.ref : options.type[0].ref,
      isArray: isArrayOfRefs,
    });
  });

  return refPaths;
}

function resolveRefValidationPaths(schema, options = {}) {
  const refsOption = options?.refs;

  if (Array.isArray(refsOption)) {
    return refsOption.map((ref) => ({
      pathname: ref.path,
      model: ref.model,
      isArray: Boolean(ref.isArray),
    }));
  }

  if (refsOption && typeof refsOption === "object") {
    return [
      {
        pathname: refsOption.path,
        model: refsOption.model,
        isArray: false,
      },
    ];
  }

  // fallback to auto detection
  return detectRefPaths(schema);
}

function validateRefsExistPlugin(schema, options = {}) {
  const refsToValidate = resolveRefValidationPaths(schema, options);

  if (!refsToValidate.length) return;

  schema.pre("save", async function () {
    for (const fieldConfig of refsToValidate) {
      const { pathname, model, isArray } = fieldConfig;
      const refValue = this[pathname];
      if (!refValue) continue;

      if (isArray && Array.isArray(refValue)) {
        for (const refId of refValue) {
          await validateDocument(refId, model, pathname, this);
        }
      } else {
        await validateDocument(refValue, model, pathname, this);
      }
    }
  });
}

module.exports = { validateRefsExistPlugin };
