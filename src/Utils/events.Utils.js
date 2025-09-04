import event from "events";
import { sendEmail , EmailSubject } from "./Sendemail.Utils.js";

export const emailEvent = new event();

emailEvent.on("email" , async (data) => {
           await sendEmail({to:data.to , subject:EmailSubject.welcome ,  html:"<h1>Hello from saraha❤️</h1>" })

})


emailEvent.on("forgotpassword" , async (data) => {
           await sendEmail({to:data.to , subject:EmailSubject.resetPassword ,  html:"<h1>Hello from saraha❤️</h1>" })

})