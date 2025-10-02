const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');

const User = require("../models/user");

// Register User

async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.json({ success: false, message: 'Missing Details' });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.json({ success: false, message: 'User Already Exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name, email, password: hashedPassword
        })

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({ success: true, user: { email: user.email, name: user.name } });

    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

// Login User

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.json({ success: false, message: 'Email and Password are required' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'Invalid Email or Password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: 'Invalid Email or Password' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({ success: true, user: { email: user.email, name: user.name } });

    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

// Check Auth

async function isAuth(req, res) {
    try {
        const user = await User.findById(req.userId).select('-password');

        return res.json({ success: true, user })

    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

// Logout

async function logout(req, res) {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        })

        return res.json({ success: true, message: 'Logged Out' });

    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

module.exports = { register, login, isAuth, logout }