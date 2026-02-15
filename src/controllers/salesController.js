const Sale = require("../models/Sale");

const createCashSale = async (req, res) => {
  try {
    const sale = await Sale.create({
      ...req.body,
      saleType: "cash",
      recordedBy: req.user._id,
    });
    return res.status(201).json(sale);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const createCreditSale = async (req, res) => {
  try {
    const sale = await Sale.create({
      ...req.body,
      saleType: "credit",
      recordedBy: req.user._id,
    });
    return res.status(201).json(sale);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const getSales = async (req, res) => {
  try {
    const sales = await Sale.find().sort({ createdAt: -1 }).populate("recordedBy", "fullName role");
    return res.status(200).json(sales);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { createCashSale, createCreditSale, getSales };
