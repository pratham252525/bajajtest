export const validateSingleKey = (body) => {
  const keys = Object.keys(body);
  return keys.length === 1 ? keys[0] : null;
};
