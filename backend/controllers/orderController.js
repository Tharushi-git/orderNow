import orderModel from '../models/orderModel.js';

const listOrders = async (req, res) => {
	try {
		const orders = await orderModel.find({}).sort({ createdAt: -1 });
		return res.json({ success: true, data: orders });
	} catch (error) {
		console.error('listOrders error:', error);
		return res.status(500).json({ success: false, message: 'Error fetching orders' });
	}
};

export { listOrders };
