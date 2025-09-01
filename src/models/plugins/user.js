const bcrypt = require("bcrypt");

const filterActivePlugin = function (schema, options) {
  schema.pre(/^find/, function (next) {
    this.find({ active: { $ne: false } });
    next();
  });
};

const generateNamePlugin = function (schema, options) {
  schema.virtual("name").get(function () {
    return `${this.firstName} ${this.lastName || ""}`.trim();
  });
};

const hasRolePlugin = function (schema, options) {
  schema.methods.hasRole = function (role) {
    if (Array.isArray(role)) {
      return role.includes(this.role);
    }
    return this.role === role;
  };
};

const validatePasswordPlugin = function (schema, options) {
  schema.methods.validatePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
  };
};

module.exports = {
  filterActivePlugin,
  generateNamePlugin,
  hasRolePlugin,
  validatePasswordPlugin,
};
