const express = require("express");
const cors = require("cors");

const errorHandler = require("./controllers/error");
const {
  authRouter,
  bookingRouter,
  cartRouter,
  categoryRouter,
  collectionRouter,
  customerRouter,
  mediaRouter,
  orderRouter,
  partnerRouter,
  productRouter,
} = require("./routes");
const { STATIC_FILES_PATH } = require("./constants");

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json({ limit: "20mb" }));
app.use(express.static(STATIC_FILES_PATH));

// routes
app.use("/auth", authRouter);
app.use("/bookings", bookingRouter);
app.use("/cart", cartRouter);
app.use("/categories", categoryRouter);
app.use("/collections", collectionRouter);
app.use("/customers", customerRouter);
app.use("/media", mediaRouter);
app.use("/orders", orderRouter);
app.use("/partners", partnerRouter);
app.use("/products", productRouter);

app.use((request, response, next) => {
  response
    .status(404)
    .json({ message: `${request.originalUrl} not found on the server!` });
});

// error handling
app.use(errorHandler);

module.exports = app;
