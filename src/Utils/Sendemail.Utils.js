import nodemailer from "nodemailer"




export async function sendEmail({ to ="" , subject = "Saraha App " , text = "" , html="" , cc="" , bcc="" , attachments=[] }) {

const transporter = nodemailer.createTransport({
  service: "gmail", 
  auth: {
    user: process.env.EMAIl,
    pass: process.env.PASSWORD_EMAIL
  },
});

 const info = await transporter.sendMail({
    from: `"ELNESR❤️" <${process.env.EMAIL}>`,
    to,
    subject,
    text, 
    html, 
    cc,
    bcc,
    attachments
  });

  console.log("Message sent:", info.messageId);

}


export const EmailSubject = {
  ConfirmEmail:"Confirm Your Email",
  resetPassword:"Reset Your Password",
  welcome:"Welcome to Saraha App",
}


