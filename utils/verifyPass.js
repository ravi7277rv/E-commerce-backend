import bcrypt from 'bcrypt';

export const ValidatePassword = async (newPass, hashedPass) => {
    try {
        const isValid = await bcrypt.compare(newPass, hashedPass);
        return isValid;
    } catch (error) {
        throw error;
    }
};