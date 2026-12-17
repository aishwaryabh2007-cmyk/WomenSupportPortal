
require("dotenv").config();

const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Admin = require("./models/Admin");

const updateAdminPassword = async () => {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL;
    const newPassword = process.env.ADMIN_PASSWORD;

    if (!email || !newPassword) {
      throw new Error("Admin email or password is missing in .env");
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      throw new Error("Existing admin account not found.");
    }

    admin.password = await bcrypt.hash(newPassword, 10);
    await admin.save();

    console.log("Admin password updated successfully!");

    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

updateAdminPassword();
