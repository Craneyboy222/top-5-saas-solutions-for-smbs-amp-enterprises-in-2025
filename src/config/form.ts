/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 30,
      regex: /^[a-zA-Z0-9_]+$/
    },
    password: {
      minLength: 8,
      requireNumbers: true,
      requireSpecialChars: true
    },
    email: {
      regex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    }
  },
  feedback: {
    maxLength: 500
  },
  reviewComment: {
    maxLength: 1000
  }
};