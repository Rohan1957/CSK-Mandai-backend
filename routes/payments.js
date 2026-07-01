const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

// Process UPI Payment
router.post('/upi', async (req, res) => {
  try {
    const { orderId, upiId, amount } = req.body;

    // Validate UPI ID format
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z]{3,}$/;
    if (!upiRegex.test(upiId)) {
      return res.status(400).json({ message: 'Invalid UPI ID format' });
    }

    // Simulate UPI payment processing
    const transactionId = `TXN-${Date.now()}`;
    const paymentStatus = 'completed';

    // Update order
    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        paymentStatus,
        transactionId,
        paymentMethod: 'UPI',
      },
      { new: true }
    );

    res.json({
      message: 'Payment processed successfully',
      transactionId,
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Verify Payment
router.post('/verify', async (req, res) => {
  try {
    const { transactionId } = req.body;
    const order = await Order.findOne({ transactionId });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      paymentStatus: order.paymentStatus,
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
