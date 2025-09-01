const twilio = require("twilio");

class Twilio {
  constructor({ accountSid, authToken, serviceId }) {
    this.serviceId = serviceId;
    this.client = twilio(accountSid, authToken, { keepAlive: true });
  }

  async createService({ friendlyName, codeLength = null, templateId = null }) {
    codeLength = codeLength || 6;
    const serviceConfig = {
      friendlyName: friendlyName,
      codeLength: codeLength,
      lookupEnabled: true,
      skipSmsToLandlines: true,
      doNotShareWarningEnabled: true,
    };
    if (templateId) {
      serviceConfig.defaultTemplateSid = templateId;
    }

    const service = await this.client.verify.v2.services.create(serviceConfig);
    return service;
  }

  async createVerification({ phone, channel = null } = {}) {
    // sms, whatsapp, call, sna, email
    channel = channel || "sms";

    const verification = await this.client.verify.v2
      .services(this.serviceId)
      .verifications.create({
        channel: channel,
        to: String(phone),
      });

    return verification;
  }

  async createVerificationCheck({ code, phone }) {
    const verificationCheck = await this.client.verify.v2
      .services(this.serviceId)
      .verificationChecks.create({
        code: String(code),
        to: String(phone),
      });

    return verificationCheck;
  }
}

module.exports = Twilio;
