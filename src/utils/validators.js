// Form validation helpers

export const validateEmail = (email) => {
  if (!email) return 'Email address is required.';
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) return 'Please enter a valid email address.';
  return null;
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return null;
};

export const validatePhone = (phone) => {
  if (!phone) return 'Phone number is required.';
  const regex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]*$/;
  if (!regex.test(phone) || phone.length < 10) return 'Please enter a valid phone number.';
  return null;
};

export const validateRequired = (value, fieldName = 'Field') => {
  if (value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)) {
    return `${fieldName} is required.`;
  }
  return null;
};
