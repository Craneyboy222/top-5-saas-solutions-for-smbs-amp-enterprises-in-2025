export const uniqueArray = (arr: any[]) => {
  return [...new Set(arr)];
};

export const chunkArray = (arr: any[], size: number): any[][] => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};