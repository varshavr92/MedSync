const express = require("express");
const svgCaptcha = require("svg-captcha");

const router = express.Router();

// Generate captcha
router.get("/captcha", (req, res) => {
  const captcha = svgCaptcha.create({
    size: 5,        // number of characters
    noise: 3,       // add noise lines
    color: false,
    background: "#ffffff"
  });

  req.session.captcha = captcha.text; // save text in session
  res.type("svg");
  res.status(200).send(captcha.data);
});

// Verify captcha
router.post("/verify-captcha", (req, res) => {
  const { captchaInput } = req.body;

  if (
    req.session.captcha &&
    captchaInput &&
    captchaInput.toLowerCase() === req.session.captcha.toLowerCase()
  ) {
    return res.json({ success: true });
  }

  return res.json({ success: false });
});

module.exports = router;
