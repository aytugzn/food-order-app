export const isNotEmpty = (values=[]) => {
  return values.every((value) => value.trim() !== "");
};

export const isEmailValid = (value='') => {
  return value.includes("@");
};
