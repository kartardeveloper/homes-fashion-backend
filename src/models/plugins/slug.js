const slugify = require("slugify");

function slugGeneratorPlugin(schema, options = {}) {
  const { source = "title", slugField = "slug" } = options;
  schema.pre("save", async function (next) {
    if (!this.isModified(source)) return next();

    const baseSlug = slugify(this[source], {
      replacement: "-",
      lower: true,
      strict: true,
      trim: true,
    });
    let slug = baseSlug;
    let count = 1;

    const Model = this.constructor;

    // Find unique slug
    while (await Model.exists({ [slugField]: slug })) {
      slug = `${baseSlug}-${count++}`;
    }

    this[slugField] = slug;
    next();
  });
}

module.exports = slugGeneratorPlugin;
