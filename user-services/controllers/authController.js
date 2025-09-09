const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "username and password required" });

  try {
    const exists = await User.findOne({ username });
    if (exists) return res.status(400).json({ message: "username already exists" });

    const hashed = bcrypt.hashSync(password, 10);
    const user = await User.create({ username, password: hashed });

    const token = jwt.sign({ id: user._id, username: user.username, role: "user" }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ user: { id: user._id, username: user.username }, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "username and password required" });

  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "invalid credentials" });

    const ok = bcrypt.compareSync(password, user.password);
    if (!ok) return res.status(400).json({ message: "invalid credentials" });

    const token = jwt.sign({ id: user._id, username: user.username, role: "user" }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ user: { id: user._id, username: user.username }, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
