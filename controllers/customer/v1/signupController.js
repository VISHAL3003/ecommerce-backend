const model = require("../../../models/index");
const dbService = require("../../../utils/dbService");

const signUp = async (req, res) => {
  try {
    const { first_name, last_name, email, password, phone } = req.body;
    if (!first_name || !last_name || !email || !password || !phone) {
      return res.validationError({ message: "All fields are required" });
    }
    const existingUser = await dbService.findOne(model.user, { email });
    if (existingUser) {
      return res.validationError({ message: "Email already exists" });
    }
    let name = `${first_name} ${last_name}`;
    let dataToCreate = {
      name,
      email,
      password,
      phone_number: phone,
      role: 2,
    };
    const newUser = await dbService.createOne(model.user, dataToCreate);
    if (!newUser) {
      return res.internalServerError({ message: "Failed to create user" });
    }
    return res.success({ message: "User created successfully", data: newUser });
  } catch (error) {
    console.error("Error in signUp:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

// const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) {
//       return res.validationError({
//         message: "Email and password are required",
//       });
//     }

//     const user = await dbService.findOne(model.user, { email });
//     if (!user) {
//       return res.validationError({ message: "Invalid email or password" });
//     }

//     const isMatch = await user.comparePassword(password);
//     if (!isMatch) {
//       return res.validationError({ message: "Invalid email or password" });
//     }

//     // You can generate a JWT token here if needed

//     return res.success({ message: "Login successful", data: user });
//   } catch (error) {
//     console.error("Error in login:", error);
//     return res.internalServerError({ message: "Internal server error" });
//   }
// };

module.exports = {
  signUp,
};
