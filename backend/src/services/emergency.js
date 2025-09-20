const SOSRequest = require('../models/SOSRequest');
const User = require('../models/User');
const EmergencyContact = require('../models/EmergencyContact');
const notificationService = require('./notification');

class EmergencyService {
  async createSOSRequest(userId, data) {
    try {
      const user = await User.findById(userId).populate('emergencyContacts');
      if (!user) {
        throw new Error('User not found');
      }

      const sosRequest = new SOSRequest({
        user: userId,
        location: {
          type: 'Point',
          coordinates: [data.longitude, data.latitude]
        },
        type: data.type,
        description: data.description,
        medicalInfo: data.medicalInfo
      });

      await sosRequest.save();

      // Send notifications
      await notificationService.sendSOSNotification({
        ...sosRequest.toObject(),
        user
      });

      return sosRequest;
    } catch (error) {
      console.error('Create SOS request error:', error);
      throw error;
    }
  }

  async updateSOSRequest(requestId, data) {
    try {
      const sosRequest = await SOSRequest.findByIdAndUpdate(
        requestId,
        { $set: data },
        { new: true }
      );

      if (!sosRequest) {
        throw new Error('SOS request not found');
      }

      return sosRequest;
    } catch (error) {
      console.error('Update SOS request error:', error);
      throw error;
    }
  }

  async resolveSOSRequest(requestId, resolutionData) {
    try {
      const sosRequest = await SOSRequest.findByIdAndUpdate(
        requestId,
        {
          $set: {
            status: 'Resolved',
            resolution: {
              resolvedAt: new Date(),
              ...resolutionData
            }
          }
        },
        { new: true }
      );

      if (!sosRequest) {
        throw new Error('SOS request not found');
      }

      // Notify contacts about resolution
      await this.notifyResolution(sosRequest);

      return sosRequest;
    } catch (error) {
      console.error('Resolve SOS request error:', error);
      throw error;
    }
  }

  async addResponder(requestId, responderData) {
    try {
      const sosRequest = await SOSRequest.findById(requestId);
      if (!sosRequest) {
        throw new Error('SOS request not found');
      }

      sosRequest.responders.push({
        ...responderData,
        responseTime: new Date(),
        status: 'Notified'
      });

      await sosRequest.save();
      return sosRequest;
    } catch (error) {
      console.error('Add responder error:', error);
      throw error;
    }
  }

  async updateResponderStatus(requestId, responderId, status) {
    try {
      const sosRequest = await SOSRequest.findOneAndUpdate(
        { _id: requestId, 'responders.responderId': responderId },
        {
          $set: {
            'responders.$.status': status
          }
        },
        { new: true }
      );

      if (!sosRequest) {
        throw new Error('SOS request or responder not found');
      }

      return sosRequest;
    } catch (error) {
      console.error('Update responder status error:', error);
      throw error;
    }
  }

  async cancelSOSRequest(requestId) {
    try {
      const sosRequest = await SOSRequest.findByIdAndUpdate(
        requestId,
        { $set: { status: 'Cancelled' } },
        { new: true }
      );

      if (!sosRequest) {
        throw new Error('SOS request not found');
      }

      // Notify contacts about cancellation
      await this.notifyCancellation(sosRequest);

      return sosRequest;
    } catch (error) {
      console.error('Cancel SOS request error:', error);
      throw error;
    }
  }

  async getActiveSOSRequests(userId) {
    try {
      return await SOSRequest.find({
        user: userId,
        status: 'Active'
      }).populate('user');
    } catch (error) {
      console.error('Get active SOS requests error:', error);
      throw error;
    }
  }

  async getNearbySOSRequests(coordinates, maxDistance = 1000) {
    try {
      return await SOSRequest.find({
        status: 'Active',
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates
            },
            $maxDistance: maxDistance
          }
        }
      }).populate('user');
    } catch (error) {
      console.error('Get nearby SOS requests error:', error);
      throw error;
    }
  }

  async notifyResolution(sosRequest) {
    try {
      const user = await User.findById(sosRequest.user);
      const emergencyContacts = await EmergencyContact.find({
        _id: { $in: user.emergencyContacts }
      });

      // Notify contacts
      for (const contact of emergencyContacts) {
        if (contact.user && contact.user.firebaseToken) {
          await notificationService.sendPushNotification(
            contact.user.firebaseToken,
            'SOS Request Resolved',
            `${user.firstName} ${user.lastName}'s emergency has been resolved`,
            {
              type: 'SOS_RESOLVED',
              sosRequestId: sosRequest.id
            }
          );
        }
      }
    } catch (error) {
      console.error('Notify resolution error:', error);
    }
  }

  async notifyCancellation(sosRequest) {
    try {
      const user = await User.findById(sosRequest.user);
      const emergencyContacts = await EmergencyContact.find({
        _id: { $in: user.emergencyContacts }
      });

      // Notify contacts
      for (const contact of emergencyContacts) {
        if (contact.user && contact.user.firebaseToken) {
          await notificationService.sendPushNotification(
            contact.user.firebaseToken,
            'SOS Request Cancelled',
            `${user.firstName} ${user.lastName}'s emergency alert has been cancelled`,
            {
              type: 'SOS_CANCELLED',
              sosRequestId: sosRequest.id
            }
          );
        }
      }
    } catch (error) {
      console.error('Notify cancellation error:', error);
    }
  }
}

module.exports = new EmergencyService();