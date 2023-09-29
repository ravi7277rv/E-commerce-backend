
export const ValidateEmailId = (email) => {
  try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
  } catch (error) {
      console.error(error);
      return false; 
  }
};