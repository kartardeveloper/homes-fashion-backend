const mongoose = require("mongoose");

const baseUser = require("./user");
const { userPlugin } = require("./plugins");
const { UserRole, PartnerVerificationStatus } = require("./constants");

const partnerSchema = new mongoose.Schema({
  ...baseUser({ requirePhone: true }),
  availability: {
    days: [String],
    timeSlots: [String],
  },
  role: {
    type: String,
    enum: [UserRole.PARTNER],
    required: true,
    default: UserRole.PARTNER,
  },
  serviceAreas: [String],
  servicesOffered: [String],
  verificationDocuments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Media",
    },
  ],
  verificationStatus: {
    type: String,
    enum: Object.values(PartnerVerificationStatus),
    default: PartnerVerificationStatus.PENDING,
  },
  verified: { type: Boolean, default: false },
});

// middlewares/hooks

partnerSchema.pre(/^find/, function (next) {
  this.populate("avatar")
    .populate("appointments")
    .populate("appointmentsCount")
    .populate("verificationDocuments");
  next();
});

// virtuals

partnerSchema.virtual("appointments", {
  ref: "Booking",
  localField: "_id",
  foreignField: "partner",
});

partnerSchema.virtual("appointmentsCount", {
  ref: "Booking",
  localField: "_id",
  foreignField: "partner",
  count: true,
});

// plugins

partnerSchema.plugin(userPlugin.filterActivePlugin);
partnerSchema.plugin(userPlugin.generateNamePlugin);
partnerSchema.plugin(userPlugin.hasRolePlugin);

const Partner = mongoose.model("Partner", partnerSchema);

module.exports = Partner;
