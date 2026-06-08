const dbConnection = require("../config/dbConnection");
const db = {};
db.sequelize = dbConnection;

db.user = require("./user");
db.products = require("./products");
db.orders = require("./orders");
db.payments = require("./payments");
db.address = require("./address");
db.categories = require("./categories");
db.cart = require("./cart");


db.cart.belongsTo(db.products, {
  foreignKey: "product_id",
});

db.products.hasMany(db.cart, {
  foreignKey: "product_id",
});

module.exports = db;
