import libphonenumber from 'google-libphonenumber';

const phoneUtil = libphonenumber.PhoneNumberUtil.getInstance();

export const formatPhoneNumber = (phoneNumber: string, region: string) => {
  const number = phoneUtil.parseAndKeepRawInput(phoneNumber, region);
  return phoneUtil.format(number, libphonenumber.PhoneNumberFormat.INTERNATIONAL);
};