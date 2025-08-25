import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date, formatString: string = 'yyyy-MM-dd') => {
  return format(date, formatString);
};

export const parseDate = (dateString: string) => {
  return parseISO(dateString);
};