import express from "express";
import nodemailer from "nodemailer";

import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.post("/send-mail", async (req, res) => {
  const { to, from, subject, message } = req.body;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html: `
        <div>
          <p><strong>Message sent by:</strong> ${from}</p>
          <p>${message.replace(/\n/g, "<br>")}</p>
        </div>
      `
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(3001, () => console.log("Mail service running on port 3001"));
