const dotenv = require("dotenv");
const path = require("path");

const CURRENT_DIRECTORY = path.dirname(__filename);
const BASE_DIRECTORY = path.join(CURRENT_DIRECTORY, "..");
const PACKAGE_NAME = path.basename(BASE_DIRECTORY);
// Load .env vars
dotenv.config({ path: path.join(BASE_DIRECTORY, ".env"), quiet: true });

// App Config
const BUSINESS_NAME = process.env.BUSINESS_NAME || PACKAGE_NAME;
const DEFAULT_USERNAME = "Verified User";
const SECRET = process.env.SECRET;
const SALT_ROUNDS = 12;

// Express App Config
const PORT = process.env.PORT || 3000;
const STATIC_FILES_PATH = path.join(BASE_DIRECTORY, "public");

// MongoDB Config
const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_NAME = process.env.MONGODB_NAME;
const MONGODB_USER = process.env.MONGODB_USER;
const MONGODB_PASSWORD = process.env.MONGODB_PASSWORD;

// Twilio Config
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_SERVICE_SID = process.env.TWILIO_SERVICE_SID;

// Razorpay Config
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;
const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET;

// Logging Config
const LOG_FILE_NAME = `${PACKAGE_NAME}.log`;
const LOG_FILE_PATH = path.join(BASE_DIRECTORY, LOG_FILE_NAME);

// valid logging levels : "error", "warn", "info", "http", "verbose", "debug", "silly"
const LOG_LEVEL = "debug";

module.exports = {
  CURRENT_DIRECTORY,
  BASE_DIRECTORY,
  PACKAGE_NAME,
  BUSINESS_NAME,
  DEFAULT_USERNAME,
  PORT,
  MONGODB_URI,
  MONGODB_NAME,
  MONGODB_USER,
  MONGODB_PASSWORD,
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  TWILIO_SERVICE_SID,
  RAZORPAY_KEY_ID,
  RAZORPAY_KEY_SECRET,
  RAZORPAY_WEBHOOK_SECRET,
  LOG_LEVEL,
  LOG_FILE_PATH,
  STATIC_FILES_PATH,
  SALT_ROUNDS,
  SECRET,
};
