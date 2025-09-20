const firebaseService = require('./firebase');
const User = require('../models/User');
const EmergencyContact = require('../models/EmergencyContact');

class NotificationService {
  async sendEmergencyAlert(alert) {
    try {
      // Find users in the affected area
      const users = await User.find({
        currentLocation: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: alert.location.coordinates
            },
            $maxDistance: alert.radius * 1000 // Convert to meters
          }
        },
        'notificationPreferences.pushEnabled': true
      });

      // Get all valid Firebase tokens
      const tokens = users
        .filter(user => user.firebaseToken)
        .map(user => user.firebaseToken);

      if (tokens.length > 0) {
        // Send push notification to all affected users
        await firebaseService.sendMulticastNotification(
          tokens,
          `${alert.severity} Alert: ${alert.title}`,
          alert.description,
          {
            type: 'EMERGENCY_ALERT',
            alertId: alert.id,
            severity: alert.severity,
            alertType: alert.type
          }
        );
      }

      // Subscribe users to location-based topic for future updates
      const topic = firebaseService.createLocationBasedTopic(
        alert.location.coordinates[1],
        alert.location.coordinates[0],
        alert.radius
      );

      await firebaseService.subscribeToTopic(tokens, topic);

      return true;
    } catch (error) {
      console.error('Error sending emergency alert:', error);
      return false;
    }
  }

  async sendSOSNotification(sosRequest) {
    try {
      // Get emergency contacts
      const emergencyContacts = await EmergencyContact.find({
        _id: { $in: sosRequest.user.emergencyContacts }
      });

      // Send notifications to emergency contacts
      const notificationPromises = emergencyContacts.map(async (contact) => {
        // Push notification if the contact has a linked user account
        if (contact.user && contact.user.firebaseToken) {
          await firebaseService.sendPushNotification(
            contact.user.firebaseToken,
            'Emergency SOS Alert',
            `${sosRequest.user.firstName} ${sosRequest.user.lastName} has triggered an SOS alert`,
            {
              type: 'SOS_ALERT',
              sosRequestId: sosRequest.id,
              userId: sosRequest.user.id,
              location: JSON.stringify(sosRequest.location)
            }
          );
        }

        // Additional notification methods can be implemented here (SMS, email, etc.)
      });

      await Promise.all(notificationPromises);

      // Notify nearby users who might be able to help
      const nearbyUsers = await User.find({
        currentLocation: {
          $near: {
            $geometry: sosRequest.location,
            $maxDistance: 1000 // 1km radius
          }
        },
        _id: { $ne: sosRequest.user.id }, // Exclude the user who sent the SOS
        'notificationPreferences.pushEnabled': true
      });

      const nearbyTokens = nearbyUsers
        .filter(user => user.firebaseToken)
        .map(user => user.firebaseToken);

      if (nearbyTokens.length > 0) {
        await firebaseService.sendMulticastNotification(
          nearbyTokens,
          'Nearby Emergency',
          'Someone nearby needs emergency assistance',
          {
            type: 'NEARBY_SOS',
            sosRequestId: sosRequest.id,
            location: JSON.stringify(sosRequest.location)
          }
        );
      }

      return true;
    } catch (error) {
      console.error('Error sending SOS notifications:', error);
      return false;
    }
  }

  async sendSafetyStatusUpdate(user) {
    try {
      // Notify emergency contacts of status change
      const emergencyContacts = await EmergencyContact.find({
        _id: { $in: user.emergencyContacts }
      });

      const notificationPromises = emergencyContacts.map(async (contact) => {
        if (contact.user && contact.user.firebaseToken) {
          await firebaseService.sendPushNotification(
            contact.user.firebaseToken,
            'Safety Status Update',
            \`${user.firstName} ${user.lastName}'s safety status has changed to ${user.safetyStatus}\`,
            {
              type: 'SAFETY_STATUS_UPDATE',
              userId: user.id,
              status: user.safetyStatus
            }
          );
        }
      });

      await Promise.all(notificationPromises);
      return true;
    } catch (error) {
      console.error('Error sending safety status update:', error);
      return false;
    }
  }

  async sendEvacuationAlert(alert) {
    try {
      // Find users in the evacuation area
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
        await firebaseService.sendMulticastNotification(
          tokens,
          'Evacuation Alert',
          alert.description,
          {
            type: 'EVACUATION_ALERT',
            alertId: alert.id,
            routes: JSON.stringify(alert.evacuationRoutes)
          }
        );
      }

      return true;
    } catch (error) {
      console.error('Error sending evacuation alert:', error);
      return false;
    }
  }
}

module.exports = new NotificationService();