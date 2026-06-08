const jwt = require("jsonwebtoken");

const genrateToken = (user, secret) => {
  return (token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      role: user.role,
      is_deleted: user.is_deleted,
      is_active: user.is_active,
    },
    secret,
    {
      expiresIn: "1d",
    }
  ));
};

module.exports = {
  genrateToken,
};
