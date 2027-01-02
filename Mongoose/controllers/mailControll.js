import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(import.meta.dirname, "..", "..", ".env") });

export const postMailData = async (req, res) => {
  const { username, mail } = req.body;

  console.log(
    "<<< ~ mailControll.js:7 ~ postMailData ~  username, mail : ",
    username,
    mail,
  );

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: mail,
      subject: "Testing",
      text: `Hi ${username}, this is a test mail.`,
    });

    if (info.rejected.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Recipient address rejected",
        rejected: info.rejected,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email accepted for delivery",
      messageId: info.messageId,
    });
  } catch (error) {
    console.log("<<< mail error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Failed to send email" });
  }
};
