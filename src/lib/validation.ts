import * as yup from 'yup';

export const userSchema = yup.object().shape({
  username: yup.string().required().max(255),
  email: yup.string().email().required(),
  password: yup.string().required().min(8),
  role: yup.string().oneOf(['user', 'admin']).required()
});

export const saasSolutionSchema = yup.object().shape({
  name: yup.string().required().max(255),
  description: yup.string().required(),
  category: yup.string().required(),
  enterprise: yup.boolean().required(),
  smb: yup.boolean().required()
});

export const reviewSchema = yup.object().shape({
  user_id: yup.number().integer().required(),
  saas_id: yup.number().integer().required(),
  rating: yup.number().min(1).max(5).required(),
  comment: yup.string()
});