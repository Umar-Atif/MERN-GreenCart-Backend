const mongoose = require('mongoose');

async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'greenCart',
        })
            .then(() => {
                console.log("Database Connected")
            })
            .catch((err) => {
                console.error(err)
            })
    } catch (err) {
        console.error(err)
    }
}

module.exports = connectDb;