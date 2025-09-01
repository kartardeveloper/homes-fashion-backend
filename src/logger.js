const { createLogger, format, transports } = require("winston");
const { combine, timestamp, printf, colorize } = format;
const { LOG_LEVEL, LOG_FILE_PATH } = require("./constants");

const loggerFormat = printf(({ level, message, timestamp }) => {
  return `${timestamp} [${level}]: ${message}`;
});

const logger = createLogger({
  level: LOG_LEVEL,
  format: combine(timestamp(), loggerFormat),
  transports: [
    new transports.Console({
      format: combine(timestamp(), colorize(), loggerFormat),
    }),
    new transports.File({ filename: LOG_FILE_PATH }),
  ],
  exceptionHandlers: [new transports.File({ filename: LOG_FILE_PATH })],
  rejectionHandlers: [new transports.File({ filename: LOG_FILE_PATH })],
});

module.exports = logger;
