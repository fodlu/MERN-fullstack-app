import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 58,
    auth: {
        user: process.env.SMTP_USER,
        password: process.env.SMTP_PASSWORD
    }
})

export default transporter;