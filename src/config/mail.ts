import nodemailer, { Transporter } from 'nodemailer';
import { env } from './env';

const createTransport = nodemailer.createTransport;

const sendEmail = async (to: string, subject: string, html: string): Promise<void> => {
  const transporter: Transporter = createTransport({
    host: env.SMTP_HOST,
    port: parseInt(env.SMTP_PORT),
    secure: true,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    to,
    subject,
    html,
  });
};

export default sendEmail;