import { handleError } from "../utils/error.util"
import nodemailer from "nodemailer"
import { Env } from "./env.config"
import SMTPTransport from "nodemailer/lib/smtp-transport"

const transporter = nodemailer.createTransport({
  host: Env.EMAIL.HOST,
  port: parseInt(Env.EMAIL.PORT || "587", 10),
  secure: Env.EMAIL.PORT === "465",
  auth: {
    user: Env.EMAIL.USER,
    pass: Env.EMAIL.PASS,
  },
})

transporter.verify((error, success) => {
  if (error) {
    console.error("Wrong transporter configuration:", error)
  } else {
    console.log("Mailserver ready")
  }
})

export const sendEmail = async (to: string, subject: string, html: string): Promise<SMTPTransport.SentMessageInfo> => {
  try {
    const mailData = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    })
    console.log(`Successfully sent email ${to}`)
    return mailData
  } catch (error) {
    console.error("Failed send email:", error)
    throw handleError({ message: "Gagal mengirim email.", status_code: 500 })
  }
}
