const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(email);
}

export function isStrongPassword(password) {
  if (typeof password !== 'string' || password.length < 8) return false;

  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  return hasLower && hasUpper && hasDigit && hasSpecial;
}

export function getPasswordRequirementMessage() {
  return 'Password must be at least 8 characters and include uppercase, lowercase, number, and special character.';
}
