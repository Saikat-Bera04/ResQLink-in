const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

class AuthService {
  generateToken(user) {
    return jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
  }

  async hashPassword(password) {
    return bcrypt.hash(password, 10);
  }

  async verifyPassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  }

  async register(userData) {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        throw new Error('Email already exists');
      }

      // Hash password
      const hashedPassword = await this.hashPassword(userData.password);

      // Create new user
      const user = new User({
        ...userData,
        password: hashedPassword,
        currentLocation: {
          type: 'Point',
          coordinates: [0, 0] // Default coordinates
        }
      });

      await user.save();

      // Generate token
      const token = this.generateToken(user);

      return { user, token };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async login(email, password) {
    try {
      // Find user
      const user = await User.findOne({ email });
      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Verify password
      const isValidPassword = await this.verifyPassword(password, user.password);
      if (!isValidPassword) {
        throw new Error('Invalid credentials');
      }

      // Generate token
      const token = this.generateToken(user);

      return { user, token };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async changePassword(userId, oldPassword, newPassword) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Verify old password
      const isValidPassword = await this.verifyPassword(oldPassword, user.password);
      if (!isValidPassword) {
        throw new Error('Invalid current password');
      }

      // Hash and update new password
      user.password = await this.hashPassword(newPassword);
      await user.save();

      return true;
    } catch (error) {
      console.error('Change password error:', error);
      throw error;
    }
  }

  async resetPassword(email) {
    try {
      const user = await User.findOne({ email });
      if (!user) {
        throw new Error('User not found');
      }

      // Generate temporary password or reset token
      const tempPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await this.hashPassword(tempPassword);

      user.password = hashedPassword;
      await user.save();

      // TODO: Send reset password email
      // This should be implemented with your email service

      return true;
    } catch (error) {
      console.error('Reset password error:', error);
      throw error;
    }
  }

  async updateUserProfile(userId, updates) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { $set: updates },
        { new: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }

  async verifyToken(token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      console.error('Token verification error:', error);
      throw error;
    }
  }

  async updateFirebaseToken(userId, firebaseToken) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { $set: { firebaseToken } },
        { new: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      console.error('Update Firebase token error:', error);
      throw error;
    }
  }
}

module.exports = new AuthService();