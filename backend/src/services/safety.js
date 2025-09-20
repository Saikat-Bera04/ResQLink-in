const SafetyReport = require('../models/SafetyReport');
const User = require('../models/User');
const notificationService = require('./notification');

class SafetyReportService {
  async createSafetyReport(userId, reportData) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const report = new SafetyReport({
        user: userId,
        location: {
          type: 'Point',
          coordinates: [reportData.longitude, reportData.latitude]
        },
        safetyLevel: reportData.safetyLevel,
        description: reportData.description,
        category: reportData.category,
        images: reportData.images || []
      });

      await report.save();

      // Notify nearby users about the new safety report
      await this.notifyNearbySafetyReport(report);

      return report;
    } catch (error) {
      console.error('Create safety report error:', error);
      throw error;
    }
  }

  async updateSafetyReport(reportId, updates) {
    try {
      const report = await SafetyReport.findByIdAndUpdate(
        reportId,
        { $set: updates },
        { new: true }
      );

      if (!report) {
        throw new Error('Safety report not found');
      }

      return report;
    } catch (error) {
      console.error('Update safety report error:', error);
      throw error;
    }
  }

  async verifySafetyReport(reportId, verifierId) {
    try {
      const report = await SafetyReport.findByIdAndUpdate(
        reportId,
        {
          $set: {
            isVerified: true,
            verifiedBy: verifierId
          }
        },
        { new: true }
      );

      if (!report) {
        throw new Error('Safety report not found');
      }

      return report;
    } catch (error) {
      console.error('Verify safety report error:', error);
      throw error;
    }
  }

  async voteSafetyReport(reportId, userId, voteType) {
    try {
      const report = await SafetyReport.findById(reportId);
      if (!report) {
        throw new Error('Safety report not found');
      }

      // Remove user from both upvotes and downvotes
      report.upvotes = report.upvotes.filter(id => id.toString() !== userId);
      report.downvotes = report.downvotes.filter(id => id.toString() !== userId);

      // Add user's vote
      if (voteType === 'upvote') {
        report.upvotes.push(userId);
      } else if (voteType === 'downvote') {
        report.downvotes.push(userId);
      }

      await report.save();
      return report;
    } catch (error) {
      console.error('Vote safety report error:', error);
      throw error;
    }
  }

  async getNearbySafetyReports(coordinates, maxDistance = 1000) {
    try {
      return await SafetyReport.find({
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [coordinates.longitude, coordinates.latitude]
            },
            $maxDistance: maxDistance
          }
        }
      }).populate('user');
    } catch (error) {
      console.error('Get nearby safety reports error:', error);
      throw error;
    }
  }

  async generateSafetyHeatmap(boundingBox, categories = []) {
    try {
      const query = {
        location: {
          $geoWithin: {
            $box: [
              [boundingBox.sw.longitude, boundingBox.sw.latitude],
              [boundingBox.ne.longitude, boundingBox.ne.latitude]
            ]
          }
        }
      };

      if (categories.length > 0) {
        query.category = { $in: categories };
      }

      const reports = await SafetyReport.find(query);

      // Process reports into heatmap data
      const heatmapData = reports.map(report => ({
        coordinates: report.location.coordinates,
        weight: this.calculateHeatmapWeight(report),
        category: report.category,
        safetyLevel: report.safetyLevel
      }));

      return heatmapData;
    } catch (error) {
      console.error('Generate safety heatmap error:', error);
      throw error;
    }
  }

  calculateHeatmapWeight(report) {
    // Base weight based on safety level
    const safetyWeights = {
      'Safe': 0.2,
      'Caution': 0.4,
      'Unsafe': 0.7,
      'Dangerous': 1.0
    };

    let weight = safetyWeights[report.safetyLevel] || 0.5;

    // Adjust weight based on verification and votes
    if (report.isVerified) {
      weight *= 1.5;
    }

    // Calculate vote score
    const voteScore = (report.upvotes.length - report.downvotes.length) / 
                     Math.max(1, report.upvotes.length + report.downvotes.length);
    
    // Adjust weight based on vote score (-0.5 to +0.5 adjustment)
    weight *= (1 + (voteScore * 0.5));

    // Time decay factor (reduces weight for older reports)
    const hoursSinceCreation = (Date.now() - report.createdAt) / (1000 * 60 * 60);
    const timeDecay = Math.exp(-hoursSinceCreation / 72); // 72 hours half-life
    weight *= timeDecay;

    return Math.max(0, Math.min(1, weight)); // Ensure weight is between 0 and 1
  }

  async getSafetyReportsByCategory(category, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const reports = await SafetyReport.find({ category })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('user');

      const total = await SafetyReport.countDocuments({ category });

      return {
        reports,
        total,
        page,
        pages: Math.ceil(total / limit)
      };
    } catch (error) {
      console.error('Get safety reports by category error:', error);
      throw error;
    }
  }

  async notifyNearbySafetyReport(report) {
    try {
      // Find users within 1km of the safety report
      const nearbyUsers = await User.find({
        currentLocation: {
          $near: {
            $geometry: report.location,
            $maxDistance: 1000
          }
        },
        'notificationPreferences.pushEnabled': true
      });

      const tokens = nearbyUsers
        .filter(user => user.firebaseToken)
        .map(user => user.firebaseToken);

      if (tokens.length > 0) {
        await notificationService.sendMulticastNotification(
          tokens,
          'New Safety Report Nearby',
          `A new ${report.safetyLevel} safety report has been posted in your area`,
          {
            type: 'SAFETY_REPORT',
            reportId: report.id,
            category: report.category,
            safetyLevel: report.safetyLevel
          }
        );
      }
    } catch (error) {
      console.error('Notify nearby safety report error:', error);
      // Don't throw error as this is a non-critical operation
    }
  }
}

module.exports = new SafetyReportService();