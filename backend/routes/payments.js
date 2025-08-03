const express = require('express');
const Payment = require('../models/Payment');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

const SUBSCRIPTION_PRICES = {
  basic: 9.99,
  standard: 19.99
};

router.post('/create-order', auth, async (req, res) => {
  try {
    const { subscription } = req.body;

    if (!['basic', 'standard'].includes(subscription)) {
      return res.status(400).json({ message: 'Invalid subscription type' });
    }

    const amount = SUBSCRIPTION_PRICES[subscription];
    const mockOrderId = `MOCK_ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const payment = new Payment({
      user: req.user._id,
      paypalOrderId: mockOrderId,
      amount,
      subscription,
      status: 'pending'
    });

    await payment.save();

    res.json({
      orderId: mockOrderId,
      amount,
      subscription,
      approvalUrl: `https://www.sandbox.paypal.com/checkoutnow?token=${mockOrderId}`
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/capture-order', auth, async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({ message: 'Order ID is required' });
    }

    const payment = await Payment.findOne({
      paypalOrderId: orderId,
      user: req.user._id,
      status: 'pending'
    });

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found or already processed' });
    }

    payment.status = 'completed';
    payment.paypalPaymentId = `MOCK_PAYMENT_${Date.now()}`;
    await payment.save();

    const user = await User.findById(req.user._id);
    user.subscription = payment.subscription;
    user.subscriptionExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
    await user.save();

    res.json({
      message: 'Payment completed successfully',
      subscription: user.subscription,
      subscriptionExpiry: user.subscriptionExpiry
    });
  } catch (error) {
    console.error('Capture order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select('amount subscription status createdAt paypalOrderId');

    res.json({ payments });
  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/subscription-info', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('subscription subscriptionExpiry');
    
    res.json({
      subscription: user.subscription,
      subscriptionExpiry: user.subscriptionExpiry,
      websiteLimit: user.getWebsiteLimit(),
      prices: SUBSCRIPTION_PRICES
    });
  } catch (error) {
    console.error('Get subscription info error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
