const model = require("../../../models/index");
const dbService = require("../../../utils/dbService");
const razorpayService = require("../../../services/razorpayService");
const { generateTransactionId } = require("../../../utils/transaction");

const createOrder = async (req, res) => {
  try {
    const { amount, product_id, product_quantity } = req.body;
    console.log("BODY: ", req.body);
    const user = await dbService.findOne(model.user, { id: req.user.id });
    if (!user) {
      return res.validationError({ message: "User not found" });
    }
    if (!amount) {
      return res.validationError({ message: "Amount is required" });
    }
    let dataToCreate = {
      user_id: req.user.id,
      amount,
      payment_status: "unpaid",
      total_price: amount,
      status: "pending",
      product_id,
      quantity: product_quantity,
    };
    const newOrder = await dbService.createOne(model.orders, dataToCreate);
    if (!newOrder) {
      return res.internalServerError({ message: "Failed to create order" });
    }

    const razorpayOrder = await razorpayService.createOrder(
      amount * 100, // amount in the smallest currency unit
      "INR", // currency code
    );
    if (!razorpayOrder) {
      return res.internalServerError({
        message: "Failed to create Razorpay order",
      });
    }

    const dataForPayment = {
      order_id: newOrder.id,
      razorpay_order_id: razorpayOrder.id,
      amount: amount,
      payment_method: "razorpay",
      payment_status: "unpaid",
      transaction_id: generateTransactionId(),
    };

    const paymentRecord = await dbService.createOne(
      model.payments,
      dataForPayment,
    );
    if (!paymentRecord) {
      return res.internalServerError({
        message: "Failed to create payment record",
      });
    }
    return res.success({
      message: "Order created successfully",
      data: {
        orderId: razorpayOrder.id,
        customer_name: user.name,
        customer_email: user.email,
        customer_mobile: user.phone_number,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        receipt: razorpayOrder.receipt,
      },
    });
  } catch (error) {
    console.error("Error in createOrder:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

const validatePayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.validationError({
        message: "Missing required payment fields",
      });
    }
    const paymentRecord = await dbService.findOne(model.payments, {
      razorpay_order_id: razorpay_order_id,
    });
    console.log("Payment Record:", paymentRecord);
    // console.log("Request Body:", paymentRecord.id);
    if (!paymentRecord) {
      return res.validationError({ message: "Payment record not found" });
    }
    const isValid = razorpayService.validatePaymentSignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    );
    if (!isValid) {
      return res.validationError({ message: "Invalid payment signature" });
    }
    await dbService.update(
      model.payments,
      { id: paymentRecord.id },
      {
        payment_status: "paid",
        razorpay_payment_id: razorpay_payment_id,
        razorpay_signature: razorpay_signature,
      },
    );
    await dbService.update(
      model.orders,
      { id: paymentRecord.order_id },
      {
        payment_status: "paid",
        status: "confirmed",
      },
    );
    return res.success({ message: "Payment validated and order confirmed" });
  } catch (error) {
    console.error("Error in validatePayment:", error);
    return res.internalServerError({ message: "Internal server error" });
  }
};

module.exports = {
  createOrder,
  validatePayment,
};
