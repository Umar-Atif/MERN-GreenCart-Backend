// Update User Cart

const User = require("../models/user");

async function updateCart(req, res) {
    try {
        const userId = req.userId; // ✅ now this works
        const { cartItems } = req.body;

        await User.findByIdAndUpdate(userId, { cartItems });

        res.json({ success: true, message: 'Cart Updated' });
    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

module.exports = updateCart;