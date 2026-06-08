const model = require("../../../models/index");
const dbService = require("../../../utils/dbService");

const addCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || !description) {
      return res.validationError({
        message: "Name and description are required",
      });
    }

    const existingCategory = await dbService.findOne(model.categories, { name });
    if (existingCategory) {
      return res.validationError({ message: "Category already exists" });
    }

    const newCategory = await dbService.createOne(model.categories, {
      name,
      description,
    });
    if (!newCategory) {
      return res.internalServerError({ message: "Failed to create category" });
    }

    return res.success({
      message: "Category created successfully",
      data: newCategory,
    });
  } catch (error) {
    console.error("Error in addCategory:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

module.exports = {
  addCategory,
};
