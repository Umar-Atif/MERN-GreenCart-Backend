const Address = require("../models/address");

// Add Address

async function addAddress(req, res) {
    try {
        const userId = req.userId
        const { address } = req.body;
        await Address.create({
            ...address,
            userId
        })
        res.json({ success: true, message: 'Address Added Successfully' });

    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

// Get Address

async function getAddress(req, res) {
    try {
        const userId = req.userId;
        const address = await Address.find({ userId });
        res.json({ success: true, address });

    } catch (err) {
        console.error(err.message);
        return res.json({ success: false, message: err.message });
    }
}

module.exports = { addAddress, getAddress };