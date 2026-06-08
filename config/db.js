if (process.env.NODE_ENV !== "test") {
  module.exports = {
    HOST: process.env.HOST,
    USER: process.env.DB_USER,
    PASSWORD: process.env.DB_PASSWORD,
    DB: process.env.DB_NAME,
    dialect: "postgres",
    port: process.env.DB_PORT,
  };
} else {
  module.exports = {
    HOST: process.env.TEST_HOST,
    USER: process.env.TEST_DB_USER,
    PASSWORD: process.env.TEST_DB_PASSWORD,
    DB: process.env.TEST_DB_NAME,
    dialect: "postgres",
    port: process.env.TEST_DB_PORT,
  };
}
