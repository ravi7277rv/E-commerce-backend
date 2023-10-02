import crypto from 'crypto';

export const ResetPasswordTokenGenerator = () => {
    try {
        const resetToken = crypto
            .randomBytes(20)
            .toString('hex');

        // const hashedToken = crypto
        //     .createHash('sha256')
        //     .update(resetToken)
        //     .digest('hex');

        const tokenExpiry = Date.now() + 5 * 60 * 1000;

        return { resetToken, tokenExpiry };
    } catch (error) {
        throw new Error('ResetPasswordToken generation failed');
    }
};