// utils/sendEmail.js
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "vvarshavr@gmail.com",  // your Gmail
    pass: "pvqg huxr bubm uxqr"  // 16-char app password
  },
});

async function sendStaffEmail(to, name, email, phone) {
  // password rule: first 4 alphabets of name + @ + last 3 digits of phone
  const generatedPassword = name.substring(0, 4).toLowerCase() + "@" + phone.slice(-3);

  const mailOptions = {
    from: "vvarshavr@gmail.com",
    to,
    subject: "Your Clinic Management System Credentials",
    text: `Hello ${name},

Your account has been created successfully.

Username: ${email}
Password: ${generatedPassword}

Please use these credentials to log in to the system.

Regards,
Clinic Admin`,
  };

  await transporter.sendMail(mailOptions);
}

module.exports = sendStaffEmail;
