const User = require("../models/User");

exports.getDashboardStats = async (req, res) => {
  try {

    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: "Student" });
    const totalSecurity = await User.countDocuments({ role: "Security" });
    const totalCleaners = await User.countDocuments({ role: "Cleaner" });

    res.json({
      totalUsers,
      totalStudents,
      totalSecurity,
      totalCleaners
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};