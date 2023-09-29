import bcrypt from 'bcrypt';

export const HashPassword = async (password) => {
    try {
        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        const hashPass = await bcrypt.hash(password, salt);
        return hashPass;
    } catch (error) {
        throw error;
    }
};

