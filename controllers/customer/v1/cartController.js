const model = require("../../../models/index");
const dbService = require("../../../utils/dbService");

const addToCart = async (req, res) => {
  try {
    const { product_id, quantity } = req.body;
    if (!product_id || !quantity) {
      return res.validationError({
        message: "Product Id, Quantity are required",
      });
    }

    let dataToCreate = {
      user_id: req.user.id,
      product_id,
      quantity,
    };

    const newItemInCart = await dbService.createOne(model.cart, dataToCreate);
    if (!newItemInCart) {
      return res.internalServerError({ message: "Failed to add to cart" });
    }
    return res.success({
      message: "Product Added to Cart successfully",
      data: newItemInCart,
    });
  } catch (error) {
    console.error("Error in addProduct:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const listCart = async (req, res) => {
  try {
    const cart = await dbService.findAll(
      model.cart,
      { user_id: req.user.id }, // 👈 goes into query
      {
        include: [
          {
            model: model.products, // make sure association is defined
            attributes: ["id", "name", "price", "image_url", "current_stock"],
          },
        ],
        attributes:  ["id", "quantity"], // only return cart item id and quantity
      },

    );
    if (!cart) {
      return res.success({ message: "Cart is empty", data: [] });
    }
    return res.success({ message: "Cart retrieved", data: cart });
  } catch (error) {
    console.error("Error in getAllProducts:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const updateCart = async (req, res) => {
  try {
    const { id, quantity, action } = req.body;
    if (!id || !quantity || !action) {
      return res.validationError({
        message: "Cart Id, Quantity and Action are required",
      });
    }

    if (!["increment", "decrement"].includes(action)) {
      return res.validationError({
        message: "Action must be increment or decrement",
      });
    }

    const quantityValue = Number(quantity);
    if (!Number.isInteger(quantityValue) || quantityValue <= 0) {
      return res.validationError({
        message: "Quantity must be a positive number",
      });
    }

    const query = { id, user_id: req.user.id };
    const existingCartItem = await dbService.findOne(model.cart, query);
    if (!existingCartItem) {
      return res.validationError({ message: "Cart item not found" });
    }

    if (
      action === "decrement" &&
      existingCartItem.quantity - quantityValue < 1
    ) {
      return res.validationError({
        message: "Quantity cannot be less than 1",
      });
    }

    const updatedCartItem =
      action === "increment"
        ? await dbService.increment(
            model.cart,
            query,
            "quantity",
            quantityValue,
          )
        : await dbService.decriment(
            model.cart,
            query,
            "quantity",
            quantityValue,
          );

    if (!updatedCartItem) {
      return res.internalServerError({ message: "Failed to update cart item" });
    }

    const cartItem = await dbService.findOne(model.cart, query);
    return res.success({
      message: "Cart item updated successfully",
      data: cartItem,
    });
  } catch (error) {
    console.error("Error in updateCart:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const deleteCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.validationError({ message: "Cart Id is required" });
    }
    const existingCartItem = await dbService.findOne(model.cart, { id });
    if (!existingCartItem) {
      return res.validationError({ message: "Cart item not found" });
    }
    const deleted = await dbService.deleteOne(model.cart, { id });
    if (!deleted) {
      return res.internalServerError({ message: "Failed to delete cart item" });
    }
    return res.success({ message: "Cart item deleted successfully" });
  } catch (error) {
    console.error("Error in deleteCart:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const clearCart = async (req, res) => {
  try {
    const deleted = await dbService.deleteMany(model.cart, {
      user_id: req.user.id,
    });
    if (!deleted) {
      return res.internalServerError({ message: "Failed to clear cart" });
    }
    return res.success({ message: "Cart cleared successfully" });
  } catch (error) {
    console.error("Error in clearCart:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

module.exports = {
  addToCart,
  listCart,
  updateCart,
  deleteCartItem,
  clearCart,
};
