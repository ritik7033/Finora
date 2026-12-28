const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.MAIL_ID,
    pass: process.env.PASS_NODEMAILER
  }
});

async function sendOTPEmail(email, otp) {
  try {
    return await transporter.sendMail({
      from: { name: "Finora", address: process.env.MAIL_ID },
      to: email,
      subject: "Finora OTP Verification",
      text: `Your OTP is ${otp}`,
      html: `
<div style="background:#f4f6f8;padding:28px 12px;font-family:Arial,sans-serif;color:#17212b;">
  <div style="max-width:440px;margin:auto;background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:30px;">
    <h1 style="margin:0;font-size:26px;color:#111;">Finora</h1>
    <div style="width:36px;height:3px;background:#16a34a;margin:14px 0 26px;"></div>
    <h2 style="font-size:21px;">Verify your identity</h2>
    <p style="color:#64748b;line-height:1.6;">Use the verification code below to securely continue to your Finora account.</p>
    <div style="background:#f0fdf4;border-radius:10px;padding:20px;text-align:center;font-size:30px;font-weight:bold;letter-spacing:8px;color:#15803d;">${otp}</div>
    <p style="font-size:13px;color:#64748b;line-height:1.6;margin-top:24px;">Never share this code with anyone. If you did not request it, you can ignore this email.</p>
    <hr style="border:0;border-top:1px solid #e5e7eb;margin:24px 0;">
    <p style="font-size:12px;color:#94a3b8;">Finora · Account Security</p>
  </div>
</div>
`
    });
  } catch (err) {
    console.error("OTP email failed:", err.code);
    throw err;
  }
}

module.exports = sendOTPEmail;