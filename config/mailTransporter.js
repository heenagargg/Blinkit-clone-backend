import nodemailer from "nodemailer";

const SMTP_HOST=process.env.SMTP_HOST
const SMTP_USER=process.env.SMTP_USER
const SMTP_PASS=process.env.SMTP_PASS

export const transporter = nodemailer.createTransport({
  service: SMTP_HOST, // or use "host" and "port" for other providers
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS, // Don't use your Gmail password // this is google app password
  },
});
