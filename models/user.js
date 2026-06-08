const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbConnection");
const sequelizePaginate = require("sequelize-paginate");
const bcrypt = require("bcrypt");

let User = sequelize.define(
  "user",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
    },
    phone_number: {
      type: DataTypes.STRING,
    },
    role: {
      type: DataTypes.INTEGER,
      required: true,
      allowNull: false,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    is_deleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    freezeTableName: true,
    hooks: {
      beforeCreate: [
        async function (user) {
          if (user.password) {
            user.password = await bcrypt.hash(user.password, 8);
          }
        },
      ],
      beforeUpdate: [
        async function (user) {
          if (user.changed("password")) {
            user.password = await bcrypt.hash(user.password, 8);
          }
        },
      ],
    },
    timestamps: true,
  }
);

User.prototype.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

User.prototype.toJSON = function () {
  let values = Object.assign({}, this.get());
  delete values.password;
  return values;
};

sequelizePaginate.paginate(User);
module.exports = User;
