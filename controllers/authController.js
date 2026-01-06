const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { oauth2Client } = require('../utils/googleClient');
const multer = require('multer');

const upload = multer({ dest: 'uploads/' });

const generateTokens = (user) => {
  console.log('Generating tokens for user:', user.email);
  const accessToken = jwt.sign(
    { _id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );

  const refreshToken = jwt.sign(
    { _id: user._id, email: user.email },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
};

const setCookies = (res, accessToken, refreshToken) => {
  console.log('Setting cookies for tokens');
  res.cookie('accessToken', accessToken, {
    httpOnly: true, secure: false, sameSite: 'Lax', maxAge: 15 * 60 * 1000
  });
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true, secure: false, sameSite: 'Lax', maxAge: 7 * 24 * 60 * 60 * 1000
  });
};

exports.googleLogin = async (req, res) => {
  console.log('Google login endpoint hit');
  try {
    const { token } = req.body;

    const ticket = await oauth2Client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture } = payload;

    let user = await User.findOne({ email });
    if (!user) user = await User.create({ name, email, image: picture });

    const { accessToken, refreshToken } = generateTokens(user);
    user.refreshToken = refreshToken;
    await user.save();

    setCookies(res, accessToken, refreshToken);
    res.json({ token: accessToken, user });
  } catch (err) {
    res.status(500).json({ message: 'Google login failed' });
  }
};

exports.refresh = async (req, res) => {
  console.log('Token refresh endpoint hit');
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) return res.status(401).json({ message: 'No refresh token' });

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded._id);

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ message: 'Invalid refresh token' });
    }

    const { accessToken, refreshToken: newRefresh } = generateTokens(user);
    user.refreshToken = newRefresh;
    await user.save();

    setCookies(res, accessToken, newRefresh);
    res.json({ message: 'Token refreshed' });
  } catch (err) {
    res.status(403).json({ message: 'Could not refresh token' });
  }
};

exports.logout = async (req, res) => {
  console.log('Logout endpoint hit');
  try {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken) {
      const decoded = jwt.decode(refreshToken);
      if (decoded?._id) {
        const user = await User.findById(decoded._id);
        if (user) {
          user.refreshToken = null;
          await user.save();
        }
      }
    }

    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out' });
  } catch {
    res.status(500).json({ message: 'Logout failed' });
  }
};

// 📌 Get current user
exports.me = async (req, res) => {
  console.log('Get current user endpoint hit');
  try {
    const user = await User.findById(req.user._id).select('-password -refreshToken');
    res.json(user);
  } catch {
    res.status(500).json({ message: 'Failed to get user' });
  }
};
