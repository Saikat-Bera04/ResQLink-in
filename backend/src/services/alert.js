const Alert = require('../models/Alert');
const User = require('../models/User');
const notificationService = require('./notification');

class AlertService {
  async createAlert(alertData) {
    try {
      const alert = new Alert({
        title: alertData.title,
        description: alertData.description,
        type: alertData.type,
        severity: alertData.severity,
        location: {
          type: 'Point',
          coordinates: [alertData.longitude, alertData.latitude]
        },
        radius: alertData.radius,
        source: alertData.source,
        translations: alertData.translations || {},
        evacuationRoutes: alertData.evacuationRoutes || [],
        startTime: alertData.startTime || new Date(),
        endTime: alertData.endTime
      });

      await alert.save();

      // Send notifications to affected users
      await notificationService.sendEmergencyAlert(alert);

      return alert;
    } catch (error) {
      console.error('Create alert error:', error);
      throw error;
    }
  }

  async updateAlert(alertId, updates) {
    try {
      const alert = await Alert.findByIdAndUpdate(
        alertId,
        { $set: updates },
        { new: true }
      );

      if (!alert) {
        throw new Error('Alert not found');
      }

      // Notify affected users about the update
      await notificationService.sendEmergencyAlert({
        ...alert.toObject(),
        title: `Update: ${alert.title}`,
        description: `Updated information: ${alert.description}`
      });

      return alert;
    } catch (error) {
      console.error('Update alert error:', error);
      throw error;
    }
  }

  async deactivateAlert(alertId) {
    try {
      const alert = await Alert.findByIdAndUpdate(
        alertId,
        {
          $set: {
            isActive: false,
            endTime: new Date()
          }
        },
        { new: true }
      );

      if (!alert) {
        throw new Error('Alert not found');
      }

      // Notify users about the deactivation
      await this.notifyAlertDeactivation(alert);

      return alert;
    } catch (error) {
      console.error('Deactivate alert error:', error);
      throw error;
    }
  }

  async getActiveAlerts(coordinates, maxDistance = null) {
    try {
      const query = { isActive: true };

      if (coordinates && maxDistance) {
        query.location = {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [coordinates.longitude, coordinates.latitude]
            },
            $maxDistance: maxDistance
          }
        };
      }

      return await Alert.find(query).sort({ severity: -1, startTime: -1 });
    } catch (error) {
      console.error('Get active alerts error:', error);
      throw error;
    }
  }

  async getAlertsByType(type, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const alerts = await Alert.find({ type })
        .sort({ startTime: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Alert.countDocuments({ type });

      return {
        alerts,
        total,
        page,
        pages: Math.ceil(total / limit)
      };
    } catch (error) {
      console.error('Get alerts by type error:', error);
      throw error;
    }
  }

  async addEvacuationRoute(alertId, routeData) {
    try {
      const alert = await Alert.findById(alertId);
      if (!alert) {
        throw new Error('Alert not found');
      }

      alert.evacuationRoutes.push({
        name: routeData.name,
        description: routeData.description,
        path: {
          type: 'LineString',
          coordinates: routeData.path
        }
      });

      await alert.save();

      // Notify users about new evacuation route
      await notificationService.sendEvacuationAlert(alert);

      return alert;
    } catch (error) {
      console.error('Add evacuation route error:', error);
      throw error;
    }
  }

  async addTranslation(alertId, language, translation) {
    try {
      const alert = await Alert.findById(alertId);
      if (!alert) {
        throw new Error('Alert not found');
      }

      alert.translations.set(language, {
        title: translation.title,
        description: translation.description
      });

      await alert.save();
      return alert;
    } catch (error) {
      console.error('Add translation error:', error);
      throw error;
    }
  }

  async notifyAlertDeactivation(alert) {
    try {
      // Find users in the affected area
      const users = await User.find({
        currentLocation: {
          $near: {
            $geometry: alert.location,
            $maxDistance: alert.radius * 1000
          }
        },
        'notificationPreferences.pushEnabled': true
      });

      const tokens = users
        .filter(user => user.firebaseToken)
        .map(user => user.firebaseToken);

      if (tokens.length > 0) {
        await notificationService.sendMulticastNotification(
          tokens,
          'Alert Update',
          `The ${alert.type} alert for your area has been deactivated`,
          {
            type: 'ALERT_DEACTIVATED',
            alertId: alert.id,
            alertType: alert.type
          }
        );
      }
    } catch (error) {
      console.error('Notify alert deactivation error:', error);
      // Don't throw error as this is a non-critical operation
    }
  }

  // Helper method to get alerts that are about to expire
  async getExpiringAlerts(thresholdHours = 1) {
    try {
      const thresholdDate = new Date();
      thresholdDate.setHours(thresholdDate.getHours() + thresholdHours);

      return await Alert.find({
        isActive: true,
        endTime: {
          $exists: true,
          $lte: thresholdDate,
          $gt: new Date()
        }
      });
    } catch (error) {
      console.error('Get expiring alerts error:', error);
      throw error;
    }
  }

  // Helper method to extend alert duration
  async extendAlertDuration(alertId, hours) {
    try {
      const alert = await Alert.findById(alertId);
      if (!alert) {
        throw new Error('Alert not found');
      }

      const newEndTime = new Date(alert.endTime || alert.startTime);
      newEndTime.setHours(newEndTime.getHours() + hours);

      alert.endTime = newEndTime;
      await alert.save();

      // Notify users about extended duration
      await notificationService.sendEmergencyAlert({
        ...alert.toObject(),
        title: `Alert Extended: ${alert.title}`,
        description: `This alert has been extended by ${hours} hours.`
      });

      return alert;
    } catch (error) {
      console.error('Extend alert duration error:', error);
      throw error;
    }
  }
}

module.exports = new AlertService();