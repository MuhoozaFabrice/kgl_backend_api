const Procurement = require("../models/Procurement");

const createProcurement = async (req, res) => {
  try {
    const procurement = await Procurement.create({
      ...req.body,
      recordedBy: req.user._id,
    });
    return res.status(201).json(procurement);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const getProcurements = async (req, res) => {
  try {
    const records = await Procurement.find()
      .sort({ createdAt: -1 })
      .populate("recordedBy", "fullName role");
    return res.status(200).json(records);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { createProcurement, getProcurements };
