const mongoose = require("mongoose");
const validator = require("validator");

const procurementSchema = new mongoose.Schema(
  {
    produceName: {
      type: String,
      required: true,
      trim: true,
      match: /^[a-zA-Z0-9 ]+$/,
    },
    produceType: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      match: /^[a-zA-Z ]+$/,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):([0-5]\d)$/,
    },
    tonnageKg: {
      type: Number,
      required: true,
      min: 100,
    },
    costUgx: {
      type: Number,
      required: true,
      min: 10000,
    },
    dealerName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      match: /^[a-zA-Z0-9 ]+$/,
    },
    branch: {
      type: String,
      required: true,
      enum: ["Maganjo", "Matugga"],
    },
    contact: {
      type: String,
      required: true,
      validate: {
        validator: (value) => validator.isMobilePhone(value, "any", { strictMode: false }),
        message: "Invalid phone number format",
      },
    },
    sellingPrice: {
      type: Number,
      required: true,
      min: 1,
    },
    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Procurement", procurementSchema);
