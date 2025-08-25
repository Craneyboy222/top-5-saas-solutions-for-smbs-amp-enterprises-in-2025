export const validateAddress = (address: any) => {
  const requiredFields = ['street', 'city', 'state', 'zipCode', 'country'];
  for (const field of requiredFields) {
    if (!address[field]) {
      throw new Error(`Address is missing required field: ${field}`);
    }
  }
  return true;
};