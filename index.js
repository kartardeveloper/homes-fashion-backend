const mongoose = require("mongoose");

const app = require("./src/app");
const logger = require("./src/logger");
const {
  PACKAGE_NAME,
  PORT,
  MONGODB_URI,
  MONGODB_NAME,
  MONGODB_USER,
  MONGODB_PASSWORD,
} = require("./src/constants");

mongoose
  .connect(MONGODB_URI, {
    dbName: MONGODB_NAME,
    user: MONGODB_USER,
    pass: MONGODB_PASSWORD,
  })
  .then((result) => {
    logger.info(
      `Connected to [${result.connection.name}] database at ${result.connection.host}`
    );
    app.listen(PORT, () => {
      logger.info(`[${PACKAGE_NAME}] app listening on port: ${PORT}`);
    });
  })
  .catch((err) => logger.error(err));
