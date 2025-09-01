const Twilio = require("./../twilio");

const ApiError = require("./error");
const {
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  TWILIO_SERVICE_SID,
} = require("./../constants");

const twilioConfig = {
  accountSid: TWILIO_ACCOUNT_SID,
  authToken: TWILIO_AUTH_TOKEN,
  serviceId: TWILIO_SERVICE_SID,
};

const sendOTP = async function (phone) {
  const twilio = new Twilio(twilioConfig);
  const verification = await twilio.createVerification({ phone: phone });
  const { status } = verification;
  if (status === "pending") {
    return verification;
  }
  throw new ApiError(
    500,
    `status: '${status}' try again later, couldn't send an otp`
  );
};

const validateOTP = async function ({ code, phone }) {
  const twilio = new Twilio(twilioConfig);
  try {
    const verificationCheck = await twilio.createVerificationCheck({
      code: code,
      phone: phone,
    });
    const { status } = verificationCheck;

    if (status === "approved") {
      return true;
    }
    if (status === "pending") {
      throw new ApiError(401, `status: '${status}', invalid otp`);
    }
    throw new ApiError(
      500,
      `status: '${status}', try again later, couldn't validate the otp`
    );
  } catch (error) {
    throw new ApiError(401, "invalid or expired OTP");
  }
};

module.exports = { sendOTP, validateOTP };
