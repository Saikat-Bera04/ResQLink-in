const User = require('../models/User');

class LocationService {
  async updateUserLocation(userId, coordinates) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        {
          $set: {
            currentLocation: {
              type: 'Point',
              coordinates: [coordinates.longitude, coordinates.latitude]
            },
            lastActive: new Date()
          }
        },
        { new: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      console.error('Update location error:', error);
      throw error;
    }
  }

  async getNearbyUsers(coordinates, maxDistance = 1000, excludeUserId = null) {
    try {
      const query = {
        currentLocation: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [coordinates.longitude, coordinates.latitude]
            },
            $maxDistance: maxDistance
          }
        }
      };

      if (excludeUserId) {
        query._id = { $ne: excludeUserId };
      }

      return await User.find(query).select('-password');
    } catch (error) {
      console.error('Get nearby users error:', error);
      throw error;
    }
  }

  async updateSafetyStatus(userId, status) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        {
          $set: {
            safetyStatus: status,
            lastActive: new Date()
          }
        },
        { new: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      console.error('Update safety status error:', error);
      throw error;
    }
  }

  async getLastKnownLocation(userId) {
    try {
      const user = await User.findById(userId).select('currentLocation lastActive');
      if (!user) {
        throw new Error('User not found');
      }

      return {
        location: user.currentLocation,
        lastActive: user.lastActive
      };
    } catch (error) {
      console.error('Get last known location error:', error);
      throw error;
    }
  }

  async getUsersInRadius(coordinates, radius) {
    try {
      return await User.find({
        currentLocation: {
          $geoWithin: {
            $centerSphere: [
              [coordinates.longitude, coordinates.latitude],
              radius / 6371 // Convert radius from km to radians
            ]
          }
        }
      }).select('-password');
    } catch (error) {
      console.error('Get users in radius error:', error);
      throw error;
    }
  }

  async trackUserMovement(userId, coordinates) {
    try {
      const user = await this.updateUserLocation(userId, coordinates);
      
      // You can implement additional tracking logic here
      // For example, storing location history, checking geofences, etc.

      return user;
    } catch (error) {
      console.error('Track user movement error:', error);
      throw error;
    }
  }

  calculateDistance(coord1, coord2) {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRad(coord2.latitude - coord1.latitude);
    const dLon = this.toRad(coord2.longitude - coord1.longitude);
    const lat1 = this.toRad(coord1.latitude);
    const lat2 = this.toRad(coord2.latitude);

    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.sin(dLon/2) * Math.sin(dLon/2) * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  toRad(value) {
    return value * Math.PI / 180;
  }
}

module.exports = new LocationService();