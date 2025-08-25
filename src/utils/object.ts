export const deepClone = (obj: object) => {
  return JSON.parse(JSON.stringify(obj));
};

export const mergeObjects = (target: object, source: object) => {
  return { ...target, ...source };
};