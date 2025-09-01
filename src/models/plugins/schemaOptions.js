// const schemaOptions = {
//   timestamps: true,
//   toJSON: {
//     virtuals: true,
//     transform: function (doc, ret, options) {
//       delete ret._id;
//       delete ret.__v;
//       return ret;
//     },
//   },
//   toObject: { virtuals: true },
// };

function schemaOptionsPlugin(schema) {
  schema.set("timestamps", true);

  schema.set("toJSON", {
    virtuals: true,
    transform(doc, ret) {
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  });

  schema.set("toObject", { virtuals: true });
}

module.exports = schemaOptionsPlugin;
