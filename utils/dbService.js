const { Op, fn, col, where } = require("sequelize");

const OPERATORS = [
  "$and",
  "$or",
  "$like",
  "$in",
  "$eq",
  "$gt",
  "$lt",
  "$gte",
  "$lte",
  "$any",
  "$between",
  "$iLike",
];

const queryBuilder = (query) => {
  if (query) {
    Object.entries(query).forEach(([key]) => {
      if (typeof query[key] === "object") {
        queryBuilder(query[key]);
      }
      if (OPERATORS.includes(key)) {
        const opKey = key.replace("$", "");
        query[Op[opKey]] = query[key];
        delete query[key];
      } else if (key === "$ne") {
        query[Op.ne] = query[key];
        delete query[key];
      } else if (key === "$nin") {
        query[Op.notIn] = query[key];
        delete query[key];
      }
    });
  }
  return query;
};

const sortParser = (input) => {
  const newSortObject = [];
  if (input) {
    Object.entries(input).forEach(([key, value]) => {
      if (value === 1) {
        newSortObject.push([key, "ASC"]);
      } else if (value === -1) {
        newSortObject.push([key, "DESC"]);
      }
    });
  }
  return newSortObject;
};

const createOne = async (model, data) => model.create(data);

const createMany = async (model, data, options = { validate: true }) =>
  model.bulkCreate(data);

const update = async (model, query, data) => {
  query = queryBuilder(query);
  let result = await model.update(data, {
    where: query,
    individualHooks: true,
  });
  result = await model.findAll({
    where: query,
  });
  return result;
};

const findOne = async (model, query) => {
  query = queryBuilder(query);
  return model.findOne({
    where: query,
  });
};

const findAll = async (model, query, options = {}) => {
  query = queryBuilder(query);

  if (options && options.select && options.select.length) {
    options.attributes = options.select;
    delete options.select;
  }

  if (options && options.sort) {
    options.order = sortParser(options.sort);
    delete options.sort;
  }

  if (options && options.include && options.include.length) {
    const include = [];
    options.include.forEach((item) => {
      if (item.query) {
        item.where = queryBuilder(item.query);
      }
      include.push(item);
    });
    options.include = include;
  }
  options = {
    where: query,
    ...options,
  };
  return model.findAll(options);
};

const decriment = async (model, query, field, incrementValue = 1) => {
  query = queryBuilder(query);
  const options = {
    where: query,
  };

  return await model.decrement({ [field]: incrementValue }, options);
};

const increment = async (model, query, field, incrementValue = 1) => {
  query = queryBuilder(query);
  const options = {
    where: query,
  };
  return await model.increment({ [field]: incrementValue }, options);
};

const deleteOne = async (model, query) => {
  query = queryBuilder(query);
  return model.destroy({
    where: query,
  });
};

const deleteMany =async (model, query) => {
  query = queryBuilder(query);
  return model.destroy({
    where: query,
  });
}

module.exports = {
  createOne,
  createMany,
  update,
  findOne,
  findAll,
  decriment,
  increment,
  deleteOne,
  deleteMany
};
