export const serializeForm = (formElement: HTMLFormElement): {[key: string]: any} => {
  const formData = new FormData(formElement);
  const data: {[key: string]: any} = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });
  return data;
};