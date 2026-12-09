const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Protect routes by verifying access token
 */
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET || 'fallback_access_secret_key_12345');

      // Get user from the token, exclude password
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Not authorized, user not found' });
      }

      // Check user account status
      if (req.user.status === 'pending') {
        return res.status(403).json({
          success: false,
          message: 'Your account is pending administrator approval. Access restricted.'
        });
      }

      if (req.user.status === 'rejected') {
        return res.status(403).json({
          success: false,
          message: 'Your account application has been rejected. Contact administrator.'
        });
      }

      next();
    } catch (error) {
      console.error('JWT Verification Error:', error);
      return res.status(401).json({ success: false, message: 'Not authorized, invalid token' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }
};

/**
 * Restrict access to specific roles
 * @param {...string} roles 
 */
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: Access is restricted to roles: [${roles.join(', ')}]. Current role: ${req.user ? req.user.role : 'None'}`
      });
    }
    next();
  };
};

module.exports = {
  protect,
  authorizeRoles
};
