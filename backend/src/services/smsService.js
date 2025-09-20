const twilio = require('twilio');

class SMSService {
  constructor() {
    this.client = null;
    this.fromNumber = process.env.TWILIO_PHONE_NUMBER;
    
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      this.client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    } else {
      console.warn('Twilio credentials not configured');
    }
  }

  async sendEmergencySMS(phoneNumber, message, userLocation = null) {
    if (!this.client) {
      throw new Error('Twilio client not initialized');
    }

    try {
      let fullMessage = `🚨 EMERGENCY ALERT - ResQLink\n\n${message}`;
      
      if (userLocation) {
        fullMessage += `\n\nLocation: ${userLocation.coordinates[1]}, ${userLocation.coordinates[0]}`;
        fullMessage += `\nGoogle Maps: https://maps.google.com/?q=${userLocation.coordinates[1]},${userLocation.coordinates[0]}`;
      }

      fullMessage += '\n\nThis is an automated emergency notification from ResQLink.';

      const result = await this.client.messages.create({
        body: fullMessage,
        from: this.fromNumber,
        to: phoneNumber
      });

      console.log(`Emergency SMS sent successfully. SID: ${result.sid}`);
      return {
        success: true,
        messageId: result.sid,
        status: result.status
      };
    } catch (error) {
      console.error('Error sending emergency SMS:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async sendSOSAlert(emergencyContacts, userInfo, location) {
    const results = [];
    
    for (const contact of emergencyContacts) {
      const message = `${userInfo.firstName} ${userInfo.lastName} has triggered an SOS alert and needs immediate assistance.`;
      
      const result = await this.sendEmergencySMS(
        contact.phoneNumber,
        message,
        location
      );
      
      results.push({
        contactId: contact.id,
        contactName: contact.name,
        phoneNumber: contact.phoneNumber,
        ...result
      });
    }
    
    return results;
  }

  async sendSafetyAlert(phoneNumbers, alertInfo, location) {
    const results = [];
    
    for (const phoneNumber of phoneNumbers) {
      const message = `Safety Alert: ${alertInfo.title}\n\n${alertInfo.description}`;
      
      const result = await this.sendEmergencySMS(
        phoneNumber,
        message,
        location
      );
      
      results.push({
        phoneNumber,
        ...result
      });
    }
    
    return results;
  }

  async testConnection() {
    if (!this.client) {
      return { success: false, error: 'Twilio client not initialized' };
    }

    try {
      // Test by fetching account info
      const account = await this.client.api.accounts(process.env.TWILIO_ACCOUNT_SID).fetch();
      return {
        success: true,
        accountSid: account.sid,
        status: account.status
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = new SMSService();
