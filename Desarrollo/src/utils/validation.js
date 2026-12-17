const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0;

const isValidId = (value) =>
  /^\d+$/.test(String(value)) && Number(value) > 0;

module.exports = { isNonEmptyString, isValidId };
