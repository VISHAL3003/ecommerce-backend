const model = require("../../../models/index");
const dbService = require("../../../utils/dbService");

const profileDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await dbService.findOne(model.user, { id: userId });
    if (!user) {
      return res.notFound({ message: "User not found" });
    }
    const address = await dbService.findAll(model.address, { user_id: userId });
    user.dataValues.address = address;
    return res.success({ message: "Profile details retrieved", data: user });
  } catch (error) {
    console.error("Error in profileDetails:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const addAddress = async (req, res) => {
  try {
    const user_id = req.user.id;
    const {
      addressLine1,
      addressLine2,
      landmark,
      city,
      state,
      postal_code,
      country,
    } = req.body;
    if (!addressLine1 || !city || !state || !postal_code || !country) {
      return res.validationError({
        message: "All address fields are required",
      });
    }
    const newAddress = await dbService.createOne(model.address, {
      user_id,
      addressLine1,
      addressLine2,
      landmark: landmark || null,
      city,
      state,
      postal_code,
      country,
    });
    if (!newAddress) {
      return res.failure({ message: "Failed to add address" });
    }
    return res.success({
      message: "Address added successfully",
      data: newAddress,
    });
  } catch (error) {
    console.error("Error in addAddress:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.validationError({
        message: "Old password and new password are required",
      });
    }
    const user = await dbService.findOne(model.user, { id: userId });
    if (!user) {
      return res.notFound({ message: "User not found" });
    }
    const isMatch = await user.comparePassword(oldPassword);
    if (!isMatch) {
      return res.validationError({ message: "Old password is incorrect" });
    }
    const updatedUser = await dbService.update(
      model.user,
      { id: userId },
      { password: newPassword }
    );
    if (!updatedUser) {
      return res.failure({ message: "Failed to change password" });
    }
    return res.success({ message: "Password changed successfully" });
  } catch (error) {
    console.error("Error in changePassword:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

module.exports = {
  profileDetails,
  addAddress,
  changePassword,
};
