const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ActivityLog = require('../models/ActivityLog');
const { sendMockEmail } = require('../utils/emailMock');

// Helper to generate access token
const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.ACCESS_TOKEN_SECRET || 'fallback_access_secret_key_12345',
    { expiresIn: '15m' }
  );
};

// Helper to generate refresh token
const generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user._id },
    process.env.REFRESH_TOKEN_SECRET || 'fallback_refresh_secret_key_12345',
    { expiresIn: '7d' }
  );
};

/**
 * Register User
 * POST /api/auth/register
 */
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'owner' // default is app owner
    });

    // Record Activity Log
    await ActivityLog.create({
      userId: user._id,
      action: 'User Registered',
      metadata: { role: user.role, email: user.email },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    // If evaluator, notify that admin needs to approve them
    if (user.role === 'evaluator') {
      // Simulate dispatching email to user
      await sendMockEmail({
        to: user.email,
        subject: 'UXPulse Application Received',
        body: `Hello ${user.name},\n\nThank you for applying to be a UX Evaluator at UXPulse. An administrator will review your application soon.`
      });

      return res.status(201).json({
        success: true,
        message: 'Registration successful! Your UX Evaluator account is pending administrator approval.',
        user: { id: user._id, name: user.name, email: user.email, role: user.role, status: user.status }
      });
    }

    // Generate tokens for automatically logging in App Owners
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshTokens.push(refreshToken);
    await user.save();

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      accessToken,
      refreshToken,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, status: user.status }
    });
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ success: false, message: 'Server error during registration' });
  }
};

/**
 * Login User
 * POST /api/auth/login
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    // Check status
    if (user.status === 'pending') {
      return res.status(403).json({ success: false, message: 'Account is pending admin approval' });
    }
    if (user.status === 'rejected') {
      return res.status(403).json({ success: false, message: 'Account application has been rejected' });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Save refresh token
    user.refreshTokens.push(refreshToken);
    user.lastLogin = new Date();
    await user.save();

    // Record Activity Log
    await ActivityLog.create({
      userId: user._id,
      action: 'User Logged In',
      metadata: { lastLogin: user.lastLogin },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    res.json({
      success: true,
      message: 'Logged in successfully!',
      accessToken,
      refreshToken,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, status: user.status }
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

/**
 * Refresh Access Token
 * POST /api/auth/refresh
 */
const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Refresh token is required' });
    }

    // Find user with this refresh token
    const user = await User.findOne({ refreshTokens: refreshToken });
    if (!user) {
      return res.status(403).json({ success: false, message: 'Invalid refresh token' });
    }

    // Verify token
    jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET || 'fallback_refresh_secret_key_12345',
      async (err, decoded) => {
        if (err || decoded.id !== user._id.toString()) {
          // Remove compromised refresh token
          await User.updateOne(
            { _id: user._id },
            { $pull: { refreshTokens: refreshToken } }
          );
          return res.status(403).json({ success: false, message: 'Invalid or expired refresh token' });
        }

        // Generate new access token
        const newAccessToken = generateAccessToken(user);
        res.json({ success: true, accessToken: newAccessToken });
      }
    );
  } catch (error) {
    console.error('Token Refresh Error:', error);
    res.status(500).json({ success: false, message: 'Server error refreshing token' });
  }
};

/**
 * Logout User
 * POST /api/auth/logout
 */
const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Refresh token is required for logout' });
    }

    // Remove token from user db
    const user = await User.findOne({ refreshTokens: refreshToken });
    if (user) {
      user.refreshTokens = user.refreshTokens.filter(t => t !== refreshToken);
      await user.save();

      // Record Activity Log
      await ActivityLog.create({
        userId: user._id,
        action: 'User Logged Out',
        ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
      });
    }

    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout Error:', error);
    res.status(500).json({ success: false, message: 'Server error during logout' });
  }
};

/**
 * Forgot Password Mock
 * POST /api/auth/forgot-password
 */
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found with this email' });
    }

    // Generate simple mock reset link
    const resetToken = jwt.sign(
      { id: user._id },
      process.env.ACCESS_TOKEN_SECRET || 'fallback_access_secret_key_12345',
      { expiresIn: '1h' }
    );

    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;

    await sendMockEmail({
      to: user.email,
      subject: 'UXPulse Password Reset Request',
      body: `Hello ${user.name},\n\nYou requested a password reset. Click the link below to reset your password:\n\n${resetLink}\n\nThis link is valid for 1 hour.`
    });

    res.json({ success: true, message: 'Password reset instructions have been logged to console successfully.' });
  } catch (error) {
    console.error('Forgot Password Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * Reset Password
 * POST /api/auth/reset-password
 */
const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ success: false, message: 'Token and new password are required' });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET || 'fallback_access_secret_key_12345');
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    // Invalidate refresh tokens on password change for security
    user.refreshTokens = [];
    await user.save();

    await ActivityLog.create({
      userId: user._id,
      action: 'Password Reset Successful',
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    res.json({ success: true, message: 'Password has been reset successfully! Please log in.' });
  } catch (error) {
    console.error('Reset Password Error:', error);
    res.status(400).json({ success: false, message: 'Invalid or expired password reset token' });
  }
};

/**
 * Get Me
 * GET /api/auth/me
 */
const getMe = async (req, res) => {
  try {
    // req.user was populated by protect middleware
    res.json({ success: true, user: req.user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  register,
  login,
  refresh,
  logout,
  forgotPassword,
  resetPassword,
  getMe
};
