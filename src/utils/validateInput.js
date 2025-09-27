// Utility functions for input validation

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {object} Validation result with isValid and message
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email) {
    return { isValid: false, message: 'Email is required' };
  }
  
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'Please enter a valid email address' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate password
 * @param {string} password - Password to validate
 * @returns {object} Validation result with isValid and message
 */
export const validatePassword = (password) => {
  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }
  
  if (password.length < 8) {
    return { isValid: false, message: 'Password must be at least 8 characters long' };
  }
  
  if (!/(?=.*[a-z])/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one lowercase letter' };
  }
  
  if (!/(?=.*[A-Z])/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one uppercase letter' };
  }
  
  if (!/(?=.*\d)/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one number' };
  }
  
  if (!/(?=.*[@$!%*?&])/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one special character' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {object} Validation result with isValid and message
 */
export const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  
  if (!phone) {
    return { isValid: false, message: 'Phone number is required' };
  }
  
  // Remove all non-digit characters except +
  const cleanPhone = phone.replace(/[^\d+]/g, '');
  
  if (!phoneRegex.test(cleanPhone)) {
    return { isValid: false, message: 'Please enter a valid phone number' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate name (first name, last name)
 * @param {string} name - Name to validate
 * @param {string} fieldName - Field name for error message
 * @returns {object} Validation result with isValid and message
 */
export const validateName = (name, fieldName = 'Name') => {
  if (!name) {
    return { isValid: false, message: `${fieldName} is required` };
  }
  
  if (name.length < 2) {
    return { isValid: false, message: `${fieldName} must be at least 2 characters long` };
  }
  
  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    return { isValid: false, message: `${fieldName} can only contain letters, spaces, hyphens, and apostrophes` };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate date of birth
 * @param {string} dateOfBirth - Date of birth to validate
 * @returns {object} Validation result with isValid and message
 */
export const validateDateOfBirth = (dateOfBirth) => {
  if (!dateOfBirth) {
    return { isValid: false, message: 'Date of birth is required' };
  }
  
  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  
  if (age < 18) {
    return { isValid: false, message: 'You must be at least 18 years old' };
  }
  
  if (age > 120) {
    return { isValid: false, message: 'Please enter a valid date of birth' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate stake amount
 * @param {number} stake - Stake amount to validate
 * @param {number} minStake - Minimum allowed stake
 * @param {number} maxStake - Maximum allowed stake
 * @param {number} balance - User's current balance
 * @returns {object} Validation result with isValid and message
 */
export const validateStake = (stake, minStake = 1, maxStake = 10000, balance = 0) => {
  if (!stake || stake <= 0) {
    return { isValid: false, message: 'Please enter a valid stake amount' };
  }
  
  if (stake < minStake) {
    return { isValid: false, message: `Minimum stake is $${minStake}` };
  }
  
  if (stake > maxStake) {
    return { isValid: false, message: `Maximum stake is $${maxStake}` };
  }
  
  if (stake > balance) {
    return { isValid: false, message: 'Insufficient balance' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate address
 * @param {string} address - Address to validate
 * @returns {object} Validation result with isValid and message
 */
export const validateAddress = (address) => {
  if (!address) {
    return { isValid: false, message: 'Address is required' };
  }
  
  if (address.length < 10) {
    return { isValid: false, message: 'Please enter a complete address' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate form data
 * @param {object} formData - Form data to validate
 * @param {object} rules - Validation rules
 * @returns {object} Validation result with isValid and errors
 */
export const validateForm = (formData, rules) => {
  const errors = {};
  let isValid = true;
  
  for (const [field, rule] of Object.entries(rules)) {
    const value = formData[field];
    let validation;
    
    switch (rule.type) {
      case 'email':
        validation = validateEmail(value);
        break;
      case 'password':
        validation = validatePassword(value);
        break;
      case 'phone':
        validation = validatePhone(value);
        break;
      case 'name':
        validation = validateName(value, rule.fieldName);
        break;
      case 'dateOfBirth':
        validation = validateDateOfBirth(value);
        break;
      case 'stake':
        validation = validateStake(value, rule.minStake, rule.maxStake, rule.balance);
        break;
      case 'address':
        validation = validateAddress(value);
        break;
      case 'required':
        validation = value ? { isValid: true, message: '' } : { isValid: false, message: `${rule.fieldName || field} is required` };
        break;
      default:
        validation = { isValid: true, message: '' };
    }
    
    if (!validation.isValid) {
      errors[field] = validation.message;
      isValid = false;
    }
  }
  
  return { isValid, errors };
};

/**
 * Sanitize input string
 * @param {string} input - Input string to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/['"]/g, '') // Remove quotes
    .replace(/[;]/g, '') // Remove semicolons
    .substring(0, 1000); // Limit length
};

/**
 * Validate file upload
 * @param {File} file - File to validate
 * @param {object} options - Validation options
 * @returns {object} Validation result with isValid and message
 */
export const validateFile = (file, options = {}) => {
  const {
    maxSize = 5 * 1024 * 1024, // 5MB default
    allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
    allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.pdf']
  } = options;
  
  if (!file) {
    return { isValid: false, message: 'Please select a file' };
  }
  
  if (file.size > maxSize) {
    return { isValid: false, message: `File size must be less than ${Math.round(maxSize / 1024 / 1024)}MB` };
  }
  
  if (!allowedTypes.includes(file.type)) {
    return { isValid: false, message: 'File type not allowed' };
  }
  
  const extension = '.' + file.name.split('.').pop().toLowerCase();
  if (!allowedExtensions.includes(extension)) {
    return { isValid: false, message: 'File extension not allowed' };
  }
  
  return { isValid: true, message: '' };
};

export default {
  validateEmail,
  validatePassword,
  validatePhone,
  validateName,
  validateDateOfBirth,
  validateStake,
  validateAddress,
  validateForm,
  sanitizeInput,
  validateFile
};
