const mongoose = require("mongoose");
const validator = require("validator");

const alphaNumPattern = /^[a-zA-Z0-9 ]+$/;
const ninPattern = /^[A-Z0-9]{14}$/;

const saleSchema = new mongoose.Schema(
  {
    saleType: {
      type: String,
      enum: ["cash", "credit"],
      required: true,
    },
    produceName: {
      type: String,
      required: true,
      trim: true,
      match: alphaNumPattern,
    },
    produceType: {
      type: String,
      trim: true,
      match: /^[a-zA-Z ]+$/,
      minlength: 2,
      required: function requiredProduceType() {
        return this.saleType === "credit";
      },
    },
    tonnageKg: {
      type: Number,
      required: true,
      min: 1,
    },
    buyerName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      match: alphaNumPattern,
    },
    salesAgentName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      match: alphaNumPattern,
    },
    date: {
      type: Date,
      required: function requiredCashDate() {
        return this.saleType === "cash";
      },
    },
    time: {
      type: String,
      match: /^([01]\d|2[0-3]):([0-5]\d)$/,
      required: function requiredCashTime() {
        return this.saleType === "cash";
      },
    },
    amountPaidUgx: {
      type: Number,
      min: 10000,
      required: function requiredAmountPaid() {
        return this.saleType === "cash";
      },
    },
    nationalId: {
      type: String,
      uppercase: true,
      match: ninPattern,
      required: function requiredNationalId() {
        return this.saleType === "credit";
      },
    },
    location: {
      type: String,
      trim: true,
      minlength: 2,
      match: alphaNumPattern,
      required: function requiredLocation() {
        return this.saleType === "credit";
      },
    },
    contacts: {
      type: String,
      required: function requiredContacts() {
        return this.saleType === "credit";
      },
      validate: {
        validator: (value) => validator.isMobilePhone(value, "any", { strictMode: false }),
        message: "Invalid phone number format",
      },
    },
    amountDueUgx: {
      type: Number,
      min: 10000,
      required: function requiredAmountDue() {
        return this.saleType === "credit";
      },
    },
    dueDate: {
      type: Date,
      required: function requiredDueDate() {
        return this.saleType === "credit";
      },
    },
    dispatchDate: {
      type: Date,
      required: function requiredDispatchDate() {
        return this.saleType === "credit";
      },
    },
    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sale", saleSchema);
