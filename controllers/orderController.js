const Order = require("../models/order");
const Product = require("../models/product");

// Place Order COD

async function placeOrderCOD(req, res) {
    try {
        const userId = req.userId;
        const { items, address } = req.body;
        if (!address || items.length === 0) {
            return res.json({ success: false, message: 'Invalid Data' });
        }

        // Calculate Amount
        let amount = await items.reduce(async (acc, item) => {
            const product = await Product.findById(item.product);
            return (await acc) + product.offerPrice * item.quantity;
        }, 0)

        // Add Tax Charge
        amount += Math.floor(amount * 0.02);
        await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: 'COD'
        });

        return res.json({ success: true, message: 'Order Placed Successfully' });

    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

// Get Orders By ID

async function getUserOrders(req, res) {
    try {
        const userId = req.userId;
        const orders = await Order.find({
            userId,
            $or: [{ paymentType: 'COD' }, { isPaid: true }]
        }).populate('items.product address').sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

// Get All Orders

async function getAllOrders(req, res) {
    try {
        const orders = await Order.find({
            $or: [{ paymentType: 'COD' }, { isPaid: true }]
        }).populate('items.product address').sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

module.exports = { placeOrderCOD, getUserOrders, getAllOrders };