const model = require("../models/index");
const dbService = require("../utils/dbService");
const jwt = require("../utils/jwt");

const login = async (email, password) => {
  try {
    const user = await dbService.findOne(model.user, { email });
    const userData = user ? user.toJSON() : null;
    if (!user) {
      return {
        flag: true,
        message: "User Does Not Exist",
      };
    }

    const activeUser = await dbService.findOne(model.user, {
      email,
      is_active: true,
    });
    if (!activeUser) {
      return {
        flag: true,
        message: "User is not active",
      };
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return {
        flag: true,
        message: "Incorrect password",
      };
    }

    const address = await dbService.findAll(model.address, {
      user_id: userData.id,
    });
    userData.address = address;

    let token = await jwt.genrateToken(user, process.env.JWT_SECRET);
    let userObj = {
      userData: { ...userData },
      token,
    };
    return {
      flag: false,
      message: "Login successful",
      data: userObj,
    };
  } catch (error) {
    console.error("Error in login:", error);
    throw new Error("Internal server error");
  }
};

module.exports = {
  login,
};
