import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  // Convert appointment date into readable format
  private formatAppointmentDate(date: string): string {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }

  // Create SMTP transporter
  private readonly transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false, // Use STARTTLS on port 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  // Send appointment confirmation email
  async sendConfirmationEmail(data: {
    email: string;
    patientName: string;
    appointmentDate: string;
    appointmentTime: string;
  }) {
    const info = await this.transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: data.email,
      subject: 'Appointment Confirmation - EHR',
      html: `
        <h2>Appointment Confirmed!</h2>
        <p>Hello ${data.patientName},</p>
        <p>Your appointment has been successfully booked.</p>
        <p><strong>Date:</strong>${this.formatAppointmentDate(data.appointmentDate)}</p>
        <p><strong>Time:</strong> ${data.appointmentTime}</p>
        <p>Thank you for choosing EHR.</p>
      `,
    });

    this.logger.log(`Confirmation email sent: ${info.messageId}`);
  }

  // Send appointment reminder email
  async sendReminderEmail(data: {
    email: string;
    patientName: string;
    appointmentDate: string;
    appointmentTime: string;
  }) {
    const info = await this.transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: data.email,
      subject: 'Appointment Reminder - EHR',
      html: `
        <h2>Appointment Reminder</h2>
        <p>Hello ${data.patientName},</p>
        <p>This is a reminder for your upcoming appointment.</p>
        <p><strong>Date:</strong> ${data.appointmentDate}</p>
        <p><strong>Time:</strong> ${data.appointmentTime}</p>
        <p>Please arrive on time.</p>
      `,
    });

    this.logger.log(`Reminder email sent: ${info.messageId}`);
  }

  // Send appointment update email
  async sendUpdateEmail(data: {
    email: string;
    patientName: string;
    appointmentDate: string;
    appointmentTime: string;
  }) {
    const info = await this.transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: data.email,
      subject: 'Appointment Updated - EHR',
      html: `
       <h2>Appointment Updated Successfully</h2>

      <p>Hello ${data.patientName},</p>

      <p>Your appointment details have been updated.</p>

       <p>
        <strong>New Date:</strong>
        ${this.formatAppointmentDate(data.appointmentDate)}
      </p>

        <p>
        <strong>New Time:</strong>
        ${data.appointmentTime}
      </p>

       <p>Thank you for choosing EHR.</p>
      `,
    });

    this.logger.log(`Update email sent: ${info.messageId}`);
  }

  // Send appointment cancellation email
  async sendCancellationEmail(data: {
    email: string;
    patientName: string;
    appointmentDate: string;
    appointmentTime: string;
  }) {
    const info = await this.transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: data.email,
      subject: 'Appointment Cancelled - EHR',
      html: `
      <h2>Appointment Cancelled</h2>

      <p>Hello ${data.patientName},</p>

      <p>Your appointment has been successfully cancelled.</p>

      <p>
        <strong>Date:</strong>
        ${this.formatAppointmentDate(data.appointmentDate)}
      </p>

      <p>
        <strong>Time:</strong>
        ${data.appointmentTime}
      </p>

      <p>If you need another appointment, please contact us.</p>

      <p>Thank you for choosing EHR.</p>
    `,
    });

    this.logger.log(`Cancellation email sent: ${info.messageId}`);
  }
}
