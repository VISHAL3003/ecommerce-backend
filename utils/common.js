function convertObjectToEnum(obj) {
  const enumArr = [];
  Object.values(obj).map((value) => enumArr.push(value));
  return enumArr;
}

module.exports = {
  convertObjectToEnum,
};
