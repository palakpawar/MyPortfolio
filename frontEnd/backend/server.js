const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Contact Route
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    console.log("Contact Form Data:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    // Optional Email Sending
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "your-email@gmail.com",
        pass: "your-app-password"
      }
    });

    await transporter.sendMail({
      from: email,
      to: "your-email@gmail.com",
      subject: "New Contact Form Message",
      text: `
Name: ${name}
Email: ${email}
Message: ${message}
      `
    });

    res.status(200).json({
      success: true,
      message: "Message Sent Successfully!"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong!"
    });
  }
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});