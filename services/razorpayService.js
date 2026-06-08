const razorpayUsername = process.env.RAZORPAY_KEY_ID;
const razorpayPassword = process.env.RAZORPAY_KEY_SECRET;
const razorpayBaseUrl = process.env.RAZORPAY_URL;

const axios = require("axios");

const createOrder = async (amount, currency) => {
  try {
    const response = await axios.post(
      `${razorpayBaseUrl}/orders`,
      { amount, currency, receipt: "receipt_" + Date.now() },
      {
        auth: {
          username: razorpayUsername,
          password: razorpayPassword,
        },
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error(
      "Error creating Razorpay order:",
      error.response ? error.response.data : error.message
    );
    throw new Error("Failed to create order with Razorpay");
  }
};

const validatePaymentSignature = (orderId, paymentId, signature) => {
  const crypto = require("crypto");
  const generatedSignature = crypto
    .createHmac("sha256", razorpayPassword)
    .update(orderId + "|" + paymentId)
    .digest("hex");
  return generatedSignature === signature;
};

module.exports = {
  createOrder,
  validatePaymentSignature,
};
