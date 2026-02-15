const jwt = require("jsonwebtoken");
const User = require("../models/User");

const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

const canRegisterUser = async (req, res, next) => {
  try {
    const usersCount = await User.countDocuments();
    if (usersCount === 0) {
      return next();
    }

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized: login required to create users" });
    }

    if (req.user.role !== "manager") {
      return res.status(403).json({ message: "Forbidden: only managers can create users" });
    }

    return next();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const registerUser = async (req, res) => {
  try {
    const { fullName, username, email, password, role } = req.body;
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists (email or username)" });
    }

    const createdUser = await User.create({ fullName, username, email, password, role });

    return res.status(201).json({
      message: "User created",
      user: {
        id: createdUser._id,
        fullName: createdUser.fullName,
        username: createdUser.username,
        email: createdUser.email,
        role: createdUser.role,
      },
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { identifier, email, username, password } = req.body;
    const resolvedIdentifier = identifier || email || username;

    const user = await User.findOne({
      $or: [{ email: resolvedIdentifier }, { username: resolvedIdentifier }],
    });

    if (!user) {
      return res.status(401).json({ message: "User does not exist" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "User does not exist" });
    }

    return res.status(200).json({
      message: "Login successful",
      token: generateToken(user),
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const listUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { canRegisterUser, registerUser, loginUser, listUsers };
