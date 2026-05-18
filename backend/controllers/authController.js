const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

/**
 * @desc    Register a new corporate profile pipeline instance
 * @route   POST /api/auth/register
 */
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, department } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User record already exists under this email corporate signature');
    }

    const sanitizedRole = role ? role.toLowerCase() : 'employee';

    const user = await User.create({
      name,
      email,
      password,
      role: sanitizedRole, 
      department
    });

    if (user) {
      // MATCHES YOUR FRONTEND: Wrap inside success and data nodes
      res.status(201).json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          department: user.department,
          token: generateToken(user._id)
        }
      });
    } else {
      res.status(400);
      throw new Error('Invalid system registry footprint parameters');
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Authenticate credentials and issue session access signatures
 * @route   POST /api/auth/login
 */
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      // MATCHES YOUR FRONTEND: Wrap inside success and data nodes
      res.status(200).json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          department: user.department,
          token: generateToken(user._id)
        }
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or profile access credentials');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser
};