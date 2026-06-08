const model = require("../../../models/index");
const dbService = require("../../../utils/dbService");

const addProduct = async (req, res) => {
  try {
    const { name, description, price, categoryId, stock, image_url } = req.body;
    if (!name || !description || !price || !categoryId || !stock) {
      return res.validationError({
        message: "Name, description, price, and category ID are required",
      });
    }

    const existingProduct = await dbService.findOne(model.products, { name });
    if (existingProduct) {
      return res.validationError({ message: "Product already exists" });
    }

    const newProduct = await dbService.createOne(model.products, {
      name,
      description,
      price,
      stock,
      current_stock: stock,
      category: categoryId,
      image_url: image_url || null,
    });
    if (!newProduct) {
      return res.internalServerError({ message: "Failed to create product" });
    }

    return res.success({
      message: "Product created successfully",
      data: newProduct,
    });
  } catch (error) {
    console.error("Error in addProduct:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await dbService.findAll(
      model.products,
      {},
      {
        attributes: ["id", "name", "price", "image_url"],
      }
    );
    return res.success({ data: products, message: "Products retrieved" });
  } catch (error) {
    console.error("Error in getAllProducts:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.validationError({ message: "Product ID is required" });
    }
    const product = await dbService.findOne(model.products, { id });
    if (!product) {
      return res.recordNotFound({ message: "Product not found" });
    }
    return res.success({ data: product, message: "Product retrieved" });
  } catch (error) {
    console.error("Error in getProductById:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  getProductById,
};
