const admin = require('firebase-admin');

class FirebaseService {
  constructor() {
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.applicationDefault(),
        // Add your Firebase configuration here
      });
    }
  }

  async sendPushNotification(token, title, body, data = {}) {
    try {
      const message = {
        notification: {
          title,
          body,
        },
        data,
        token,
      };

      const response = await admin.messaging().send(message);
      return { success: true, messageId: response };
    } catch (error) {
      console.error('Error sending push notification:', error);
      return { success: false, error: error.message };
    }
  }

  async sendMulticastNotification(tokens, title, body, data = {}) {
    try {
      const message = {
        notification: {
          title,
          body,
        },
        data,
        tokens,
      };

      const response = await admin.messaging().sendMulticast(message);
      return {
        success: true,
        successCount: response.successCount,
        failureCount: response.failureCount,
        responses: response.responses,
      };
    } catch (error) {
      console.error('Error sending multicast notification:', error);
      return { success: false, error: error.message };
    }
  }

  async sendTopicNotification(topic, title, body, data = {}) {
    try {
      const message = {
        notification: {
          title,
          body,
        },
        data,
        topic,
      };

      const response = await admin.messaging().send(message);
      return { success: true, messageId: response };
    } catch (error) {
      console.error('Error sending topic notification:', error);
      return { success: false, error: error.message };
    }
  }

  async subscribeToTopic(tokens, topic) {
    try {
      const response = await admin.messaging().subscribeToTopic(tokens, topic);
      return {
        success: true,
        successCount: response.successCount,
        failureCount: response.failureCount,
        errors: response.errors,
      };
    } catch (error) {
      console.error('Error subscribing to topic:', error);
      return { success: false, error: error.message };
    }
  }

  async unsubscribeFromTopic(tokens, topic) {
    try {
      const response = await admin.messaging().unsubscribeFromTopic(tokens, topic);
      return {
        success: true,
        successCount: response.successCount,
        failureCount: response.failureCount,
        errors: response.errors,
      };
    } catch (error) {
      console.error('Error unsubscribing from topic:', error);
      return { success: false, error: error.message };
    }
  }

  // Helper method to create topic name from location
  createLocationBasedTopic(latitude, longitude, radius) {
    // Round coordinates to reduce number of topics
    const lat = Math.round(latitude * 10) / 10;
    const lng = Math.round(longitude * 10) / 10;
    return `location_${lat}_${lng}_${radius}`;
  }

  // Helper method to validate FCM token
  async validateToken(token) {
    try {
      await admin.messaging().send({
        token,
        data: { validate: 'true' },
        android: { priority: 'normal' },
        apns: { headers: { 'apns-priority': '5' } },
      });
      return true;
    } catch (error) {
      if (error.code === 'messaging/invalid-registration-token' ||
          error.code === 'messaging/registration-token-not-registered') {
        return false;
      }
      throw error;
    }
  }
}

module.exports = new FirebaseService();