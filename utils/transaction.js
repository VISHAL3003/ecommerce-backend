const generateTransactionId = () => {
  const randomPart = Math.random().toString(36).substring(2, 10);
  return "txn_" + randomPart + "_" + Date.now();
};

module.exports = {
  generateTransactionId,
};
