import { validateUsername } from '../lib/authValidator';
import { validatePassword } from '../lib/authValidator';

describe('Auth Validator', () => {
    it('should validate a valid username with at least 8 alphanumeric characters', () => {
        const result = validateUsername('username123');
        expect(result).toBe(true);
    });

    it('should validate a valid password with at least 12 complex characters', () => {
        const result = validatePassword('Password1234567890!');
        expect(result).toBe(true);
    });

    it('should not validate an invalid username with less than 8 alphanumeric characters', () => {
        const result = validateUsername('us');
        expect(result).toBe(false);
    });

    it('should not validate an invalid password with less than 12 complex characters', () => {
        const result = validatePassword('pass');
        expect(result).toBe(false);
    });
});
