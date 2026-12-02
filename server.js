import "dotenv/config";
import express from "express";
import multer from "multer";
import nodemailer from "nodemailer";
import path from "node:path";
import fs from "node:fs";

const app = express();
const port = Number(process.env.PORT || 4173);
const apiPort = Number(process.env.API_PORT || 3001);
const mailTo = process.env.MAIL_TO || "sales@skandrelaytronics.com";
const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || 465);
const smtpSecure = process.env.SMTP_SECURE
  ? process.env.SMTP_SECURE === "true"
  : smtpPort === 465;

const distDirectory = path.resolve(process.cwd(), "dist");
const allowedExtensions = /\.(pdf|xls|xlsx|csv|dwg|dxf|dwf|step|stp|png|jpe?g|gif|txt)$/i;
const maxFileSize = 25 * 1024 * 1024;
const maxFiles = 10;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: maxFileSize,
    files: maxFiles,
  },
  fileFilter: (_request, file, callback) => {
    if (!allowedExtensions.test(file.originalname)) {
      callback(new Error(`Unsupported file type: ${file.originalname}`));
      return;
    }
    callback(null, true);
  },
});

app.use(express.urlencoded({ extended: false, limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/request-quote", upload.array("supportingFiles", maxFiles), async (request, response) => {
  if (!smtpHost || !process.env.SMTP_USERNAME || !process.env.SMTP_PASSWORD) {
    response.status(503).json({ error: "Email service is not configured." });
    return;
  }

  const companyName = String(request.body.companyName || "").trim();
  const contactName = String(request.body.contactName || "").trim();
  const businessEmail = String(request.body.businessEmail || "").trim();
  const phone = String(request.body.phone || "").trim();
  const productApplication = String(request.body.productApplication || "").trim();
  const quantity = String(request.body.quantity || "").trim();
  const deliveryDate = String(request.body.deliveryDate || "").trim();
  const projectDescription = String(request.body.projectDescription || "").trim();
  const testingRequirements = String(request.body.testingRequirements || "").trim();
  const certificationRequirements = String(request.body.certificationRequirements || "").trim();

  if (!companyName || !contactName || !businessEmail || !productApplication || !quantity || !projectDescription) {
    response.status(400).json({ error: "Please complete all required fields." });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: process.env.SMTP_USERNAME,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const text = [
    "New quote request",
    "",
    `Company: ${companyName}`,
    `Contact name: ${contactName}`,
    `Business email: ${businessEmail}`,
    `Phone: ${phone || "Not provided"}`,
    `Product / application: ${productApplication}`,
    `Estimated quantity: ${quantity}`,
    `Required delivery date: ${deliveryDate || "Not provided"}`,
    "",
    "Project description:",
    projectDescription,
    "",
    "Testing requirements:",
    testingRequirements || "Not provided",
    "",
    "Certification / qualification requirements:",
    certificationRequirements || "Not provided",
  ].join("\n");

  const html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USERNAME,
      to: mailTo,
      replyTo: businessEmail,
      subject: `Request for quote - ${companyName}`,
      text,
      html,
      attachments: (request.files || []).map((file) => ({
        filename: file.originalname,
        content: file.buffer,
        contentType: file.mimetype,
      })),
    });
    response.json({ success: true });
  } catch (error) {
    const isAuthenticationError = error.code === "EAUTH" || error.responseCode === 535;
    console.error("Quote email delivery failed:", {
      code: error.code,
      responseCode: error.responseCode,
      message: error.message,
    });

    if (isAuthenticationError) {
      response.status(503).json({
        error: `The email service could not authenticate. Please contact ${mailTo} while we resolve this.`,
        code: "SMTP_AUTH_FAILED",
      });
      return;
    }

    response.status(502).json({
      error: "The quote could not be sent. Please try again later.",
      code: "SMTP_DELIVERY_FAILED",
    });
  }
});

app.use((error, _request, response, _next) => {
  if (error instanceof multer.MulterError || error.message?.startsWith("Unsupported file type")) {
    response.status(400).json({ error: error.message });
    return;
  }
  console.error(error);
  response.status(500).json({ error: "Could not process the request." });
});

if (fs.existsSync(distDirectory)) {
  app.use(express.static(distDirectory));
  app.get("*", (_request, response) => {
    response.sendFile(path.join(distDirectory, "index.html"));
  });
}

if (process.env.NODE_ENV === "production") {
  app.listen(port, "0.0.0.0", () => {
    console.log(`Skand Relaytronics server listening on port ${port}`);
  });
} else {
  app.listen(apiPort, "0.0.0.0", () => {
    console.log(`Skand Relaytronics API listening on port ${apiPort}`);
  });
}
