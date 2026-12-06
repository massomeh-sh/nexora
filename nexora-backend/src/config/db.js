
const mongoose = require("mongoose");
const dns = require("node:dns");

dns.setServers(["1.1.1.1"]);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ اتصال به MongoDB برقرار شد: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ خطا در اتصال به دیتابیس: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
