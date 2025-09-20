const { AuthenticationError, UserInputError } = require('apollo-server-express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { PubSub } = require('graphql-subscriptions');

const User = require('../models/User');
const Alert = require('../models/Alert');
const SafetyReport = require('../models/SafetyReport');
const SOSRequest = require('../models/SOSRequest');
const EmergencyContact = require('../models/EmergencyContact');
const smsService = require('../services/smsService');

const pubsub = new PubSub();

const resolvers = {
  Query: {
    me: async (_, __, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');
      return await User.findById(user.id).populate('emergencyContacts');
    },

    user: async (_, { id }) => {
      return await User.findById(id).populate('emergencyContacts');
    },

    nearbyUsers: async (_, { latitude, longitude, distance }) => {
      return await User.find({
        currentLocation: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [longitude, latitude]
            },
            $maxDistance: distance * 1000 // Convert to meters
          }
        }
      });
    },

    alerts: async (_, { type, severity }) => {
      const query = {};
      if (type) query.type = type;
      if (severity) query.severity = severity;
      return await Alert.find(query);
    },

    activeAlerts: async () => {
      return await Alert.find({ isActive: true });
    },

    nearbyAlerts: async (_, { latitude, longitude, distance }) => {
      return await Alert.find({
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [longitude, latitude]
            },
            $maxDistance: distance * 1000
          }
        },
        isActive: true
      });
    },

    safetyReports: async (_, { category }) => {
      const query = category ? { category } : {};
      return await SafetyReport.find(query)
        .populate('user')
        .populate('verifiedBy');
    },

    nearbySafetyReports: async (_, { latitude, longitude, distance }) => {
      return await SafetyReport.find({
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [longitude, latitude]
            },
            $maxDistance: distance * 1000
          }
        }
      }).populate('user').populate('verifiedBy');
    },

    sosRequests: async (_, { status }, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');
      const query = status ? { status } : {};
      return await SOSRequest.find(query)
        .populate('user')
        .populate('notifiedContacts.contact');
    },

    activeSosRequests: async (_, __, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');
      return await SOSRequest.find({ status: 'Active' })
        .populate('user')
        .populate('notifiedContacts.contact');
    },

    emergencyContacts: async (_, __, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');
      return await EmergencyContact.find({ user: user.id });
    }
  },

  Mutation: {
    register: async (_, { input }) => {
      const existingUser = await User.findOne({ email: input.email });
      if (existingUser) {
        throw new UserInputError('Email already exists');
      }

      const user = new User({
        ...input,
        currentLocation: {
          type: 'Point',
          coordinates: [0, 0] // Default coordinates
        }
      });

      await user.save();

      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      return { token, user };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) {
        throw new UserInputError('Invalid credentials');
      }

      const validPassword = await user.comparePassword(password);
      if (!validPassword) {
        throw new UserInputError('Invalid credentials');
      }

      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      return { token, user };
    },

    updateProfile: async (_, { input }, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');

      const updatedUser = await User.findByIdAndUpdate(
        user.id,
        { $set: input },
        { new: true }
      );

      return updatedUser;
    },

    addEmergencyContact: async (_, { input }, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');

      const contact = new EmergencyContact({
        ...input,
        user: user.id
      });

      await contact.save();

      await User.findByIdAndUpdate(
        user.id,
        { $push: { emergencyContacts: contact.id } }
      );

      return contact;
    },

    updateLocation: async (_, { latitude, longitude }, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');

      const updatedUser = await User.findByIdAndUpdate(
        user.id,
        {
          $set: {
            currentLocation: {
              type: 'Point',
              coordinates: [longitude, latitude]
            }
          }
        },
        { new: true }
      );

      pubsub.publish('USER_LOCATION_UPDATED', {
        userLocationUpdated: updatedUser.currentLocation
      });

      return updatedUser;
    },

    createAlert: async (_, { input }, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');

      const alert = new Alert({
        ...input,
        location: {
          type: 'Point',
          coordinates: [input.longitude, input.latitude]
        }
      });

      await alert.save();

      pubsub.publish('ALERT_CREATED', {
        alertCreated: alert
      });

      return alert;
    },

    createSafetyReport: async (_, { input }, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');

      const report = new SafetyReport({
        ...input,
        user: user.id,
        location: {
          type: 'Point',
          coordinates: [input.longitude, input.latitude]
        }
      });

      await report.save();

      pubsub.publish('SAFETY_REPORT_CREATED', {
        safetyReportCreated: report
      });

      return report;
    },

    createSosRequest: async (_, { input }, { user }) => {
      if (!user) throw new AuthenticationError('Not authenticated');

      const currentUser = await User.findById(user.id).populate('emergencyContacts');
      
      const sosRequest = new SOSRequest({
        ...input,
        user: user.id,
        location: {
          type: 'Point',
          coordinates: [input.longitude, input.latitude]
        }
      });

      await sosRequest.save();

      // Send SMS alerts to emergency contacts
      if (currentUser.emergencyContacts && currentUser.emergencyContacts.length > 0) {
        try {
          const smsResults = await smsService.sendSOSAlert(
            currentUser.emergencyContacts,
            currentUser,
            sosRequest.location
          );
          
          // Update SOS request with notification results
          sosRequest.notifiedContacts = smsResults.map(result => ({
            contact: result.contactId,
            notifiedAt: new Date(),
            notificationMethod: 'SMS',
            status: result.success ? 'Sent' : 'Failed'
          }));
          
          await sosRequest.save();
        } catch (error) {
          console.error('Error sending SOS SMS alerts:', error);
        }
      }

      pubsub.publish('SOS_REQUEST_CREATED', {
        sosRequestCreated: sosRequest
      });

      return sosRequest;
    }
  },

  Subscription: {
    alertCreated: {
      subscribe: () => pubsub.asyncIterator(['ALERT_CREATED'])
    },
    alertUpdated: {
      subscribe: () => pubsub.asyncIterator(['ALERT_UPDATED'])
    },
    sosRequestCreated: {
      subscribe: () => pubsub.asyncIterator(['SOS_REQUEST_CREATED'])
    },
    sosRequestUpdated: {
      subscribe: () => pubsub.asyncIterator(['SOS_REQUEST_UPDATED'])
    },
    safetyReportCreated: {
      subscribe: () => pubsub.asyncIterator(['SAFETY_REPORT_CREATED'])
    },
    userLocationUpdated: {
      subscribe: () => pubsub.asyncIterator(['USER_LOCATION_UPDATED'])
    },
    userSafetyStatusUpdated: {
      subscribe: () => pubsub.asyncIterator(['USER_SAFETY_STATUS_UPDATED'])
    }
  }
};

module.exports = resolvers;