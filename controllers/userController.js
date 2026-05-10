const { verifyBVN } = require("../services/nibssService");

exports.verifyUser = async (req, res) => {
  try {
    const { email, bvn } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Call REAL API
    const result = await verifyBVN(bvn);

    if (result.status !== "success") {
      return res.status(400).json({ message: "Verification failed" });
    }

    user.bvn = bvn;
    user.isVerified = true;

    await user.save();

    res.json({
      message: "User verified with NIBSS",
      user
    });

  } catch (err) {
    res.status(500).json({ error: err });
  }
};