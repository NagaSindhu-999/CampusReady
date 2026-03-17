const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  const mailOptions = {
    from: `"CampusReady" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  };
  return await transporter.sendMail(mailOptions);
};

const sendOTPEmail = async (email, otp) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 10px;">
      <h2 style="color: #4f46e5; text-align: center;">CampusReady</h2>
      <h3 style="color: #333; text-align: center;">Email Verification</h3>
      <p style="color: #555;">Your One-Time Password (OTP) for email verification is:</p>
      <div style="background: #4f46e5; color: white; font-size: 32px; font-weight: bold; text-align: center; padding: 20px; border-radius: 8px; letter-spacing: 8px;">
        ${otp}
      </div>
      <p style="color: #888; font-size: 12px; text-align: center; margin-top: 20px;">
        This OTP is valid for 10 minutes. Do not share it with anyone.
      </p>
      <p style="color: #888; font-size: 12px; text-align: center;">
        CampusReady
      </p>
    </div>
  `;
  return await sendEmail({ to: email, subject: 'Email Verification OTP - CampusReady', html });
};

const sendPasswordResetEmail = async (email, token) => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${token}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 10px;">
      <h2 style="color: #4f46e5; text-align: center;">CampusReady</h2>
      <h3 style="color: #333; text-align: center;">Password Reset Request</h3>
      <p style="color: #555;">Click the button below to reset your password. This link is valid for 30 minutes.</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${resetUrl}" style="background: #4f46e5; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-size: 16px;">
          Reset Password
        </a>
      </div>
      <p style="color: #888; font-size: 12px; text-align: center;">
        If you did not request this, please ignore this email.
      </p>
    </div>
  `;
  return await sendEmail({ to: email, subject: 'Password Reset - CampusReady', html });
};

const sendResetOTPEmail = async (email, otp) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 10px;">
      <h2 style="color: #4f46e5; text-align: center;">CampusReady</h2>
      <h3 style="color: #333; text-align: center;">Password Reset OTP</h3>
      <p style="color: #555;">Your One-Time Password (OTP) for password reset is:</p>
      <div style="background: #ef4444; color: white; font-size: 32px; font-weight: bold; text-align: center; padding: 20px; border-radius: 8px; letter-spacing: 8px;">
        ${otp}
      </div>
      <p style="color: #888; font-size: 12px; text-align: center; margin-top: 20px;">
        This OTP is valid for 10 minutes. Do not share it with anyone.
      </p>
      <p style="color: #888; font-size: 12px; text-align: center;">
        CampusReady
      </p>
    </div>
  `;
  return await sendEmail({ to: email, subject: 'Password Reset OTP - CampusReady', html });
};

module.exports = { sendEmail, sendOTPEmail, sendPasswordResetEmail, sendResetOTPEmail };
