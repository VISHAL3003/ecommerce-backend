const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbConnection");
const sequelizePaginate = require("sequelize-paginate");
const User = require("./user");
const Products = require("./products");

let Cart = sequelize.define(
  "cart",
    {
        id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        },
        user_id: {
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: "id",
        },
        allowNull: false,
        },
        product_id: {
        type: DataTypes.INTEGER,
        references: {
            model: Products,
            key: "id",
        },
        allowNull: false,
        },
        quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        },
    },
    {
        freezeTableName: true,
        timestamps: true,
    }
);

sequelizePaginate.paginate(Cart);
module.exports = Cart;