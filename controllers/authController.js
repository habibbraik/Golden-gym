import { StatusCodes } from 'http-status-codes';
import { attachCookiesToResponse } from '../utils/jwt.js';
import  createTokenUser  from '../utils/createTokenUser.js'
import User from '../models/User.js';
import { BadRequestError } from '../errors/customErrors.js'
import { UnauthenticatedError } from '../errors/customErrors.js'
const register = async (req, res) => {
    const { name, email, password,lastName,phoneNumber } = req.body;
    const emailAlreadyExists = await User.findOne({ email });
    if (emailAlreadyExists) {
        throw new BadRequestError('Email already exists');
    }
    // first registered user is an admin
    const isFirstAccount = (await User.countDocuments({})) === 0;
    let role;
    let status;
    if (isFirstAccount) {
        role = 'admin';
    } else {
        // Define your logic for assigning 'user' or 'coache' roles
        // Here we assign 'coache' based on some condition, e.g., a query parameter or some other logic
        role = 'user'; // Default rol
        status=false
        if (req.body.role === 'coache') { // Example condition, customize as needed
            role = 'coache';
            status=true
        }
    }
    const user = await User.create({ name, email, password, lastName,role,phoneNumber,status });
    const tokenUser = createTokenUser(user);
    attachCookiesToResponse({ res, user: tokenUser });
};  
const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new BadRequestError('Please provide email and password');
    }
    const user = await User.findOne({ email });
    if (!user) {
        throw new UnauthenticatedError('Invalid Credentials');
    }
    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) {
        throw new UnauthenticatedError('Invalid Credentials');
    }
    const tokenUser = createTokenUser(user);
    attachCookiesToResponse({ res, user: tokenUser });
};
const logout = async (req, res) => {
    res.cookie('token', 'logout', {
        httpOnly: true,
        expires: new Date(Date.now())
    });
    res.status(StatusCodes.OK).json({ msg: 'user logged out!' });
};

export {
    register,
    login,
    logout
};
