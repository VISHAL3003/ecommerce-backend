const model = require("../../../models/index");
const dbService = require("../../../utils/dbService");
const authService = require("../../../services/auth");

const login = async (req, res) => {
  try {
    let { email, password } = req.body;
    if (!email || !password) {
      return res.validationError({
        message: "Email and password are required",
      });
    }
    let result = await authService.login(email, password);
    if (result.flag) {
      return res.failure({ message: result.message });
    }
    return res.success({
      data: result.data,
      message: result.message,
    });
  } catch (error) {
    console.error("Error in login:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

module.exports = {
  login,
};
