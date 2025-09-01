const { validateDocument } = require("./../../utils/document");

const calculateItemPricePlugin = function (schema, options) {
  schema.pre("save", async function (next) {
    await validateDocument(this.product, "Product", "product", this);
    const Product = this.model("Product");
    const product = await Product.findById(this.product);

    this.pricePerItem = product.price;
    this.totalPrice = product.price * this.quantity;

    next();
  });
};

module.exports = { calculateItemPricePlugin };
