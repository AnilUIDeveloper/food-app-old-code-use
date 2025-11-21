const express = require("express");
const router = express.Router();
const NewUser = require("../db/NewUser");
const { body, validationResult } = require("express-validator");

router.post(
  "/createuser",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("password")
      .isLength({ min: 5 })
      .withMessage("Password must be 5+ characters"),
    body("email").isEmail().withMessage("Enter a valid email"),
    body("location").notEmpty().withMessage("Location is required"),
  ],
  async (req, res) => {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, password, email, location } = req.body;

    try {
      const user = await NewUser.create({
        name,
        password,
        email,
        location,
      });

      return res.json({ success: true, user });
    } catch (error) {
      console.error("Error creating user:", error);
      return res.status(500).json({ success: false, error: "Server error" });
    }
  }
);

module.exports = router;
