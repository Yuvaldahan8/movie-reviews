import bcrypt from 'bcrypt';
import User from '../models/user.js';

export async function registerUser(email: string, password: string) {
    const existingUser = await User.findOne({ email });
    if (existingUser) { 
        return null;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword });
    return user;
}