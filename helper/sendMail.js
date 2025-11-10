import { transporter } from "../config/mailTransporter.js";

const SMTP_USER=process.env.SMTP_USER

const sendMail = async ({ sendTo, subject, html }) => {
  let mailOptions = {
    from: `"Astroguide" <${SMTP_USER}>`,
    to:sendTo,
    subject: subject,
    html: html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    // console.log("info after sending mail", info);
    return info
  } catch (error) {
    console.log("error during sending mail", error);
  }
};

export default sendMail
