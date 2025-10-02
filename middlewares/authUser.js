const jwt = require('jsonwebtoken');

async function authUser(req, res, next) {
    const { token } = req.cookies;

    if (!token) {
        return res.json({ success: false, message: 'Not Authorized' });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)
        if (tokenDecode.id) {
            req.userId = tokenDecode.id
        } else {
            return res.json({ success: false, message: 'Not Authorized' });
        }
        next();
        
    } catch (err) {
        return res.json({ success: false, message: err.message });
    }
}

module.exports = authUser;