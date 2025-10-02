const jwt = require('jsonwebtoken');

async function authSeller(req, res, next) {
    const { sellerToken } = req.cookies;

    if (!sellerToken) {
        return res.json({ success: false, message: 'Not Authorized' });
    }
    try {
        const tokenDecode = jwt.verify(sellerToken, process.env.JWT_SECRET)
        if (tokenDecode.email === process.env.SELLER_EMAIL) {
            return next();
        } else {
            return res.json({ success: false, message: 'Not Authorized' });
        }

    } catch (err) {
        return res.json({ success: false, message: err.message });
    }
}

module.exports = authSeller;