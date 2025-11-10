// SENDING MAILS THRIUGH 'RESEND' 
// BUT IT SENDS THE MAIL ONLY TO THE ONE ACCOUNT - WHICH IS THE REGISTERED ACCOUNT
// ALTERNATE - NOW USING NODEMAILER
// AS NODEMAILER SENDS MAIL TO THE ALL MAIL ADDRESSES



// import { Resend } from "resend";

// const RESEND_API_KEY = process.env.RESEND_API_KEY;

// const resend = new Resend(RESEND_API_KEY);

// const sendEmail = async ({ sendTo, subject, html }) => {
//   try {
//     resend.domains.create({ name: sendTo });
//     const { data, error } = await resend.emails.send({
//       from: "Blinkey <onboarding@resend.dev>",
//       to: sendTo,
//       subject: subject,
//       html: html,
//     });

//     if (error) {
//       return console.error({ error });
//     }

//     return data;
//   } catch (error) {
//     console.log("Error during sending email:", error);
//   }
// };

// export default sendEmail;
