export const debounce = (func: Function, wait: number) => {
  let timeout: NodeJS.Timeout;
  return function(...args: any[]) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};