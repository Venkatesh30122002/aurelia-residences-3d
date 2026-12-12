
import nodemailer from "nodemailer";

interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
}

// Escape user input before placing it inside HTML.

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character] ?? character;
  });
}


export async function sendBookingEmail(
  booking: BookingDetails
): Promise<void> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!host || !user || !pass || !adminEmail) {
    throw new Error("SMTP configuration is incomplete.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });

  await transporter.sendMail({
    from: `"Aurelia Residences" <${user}>`,
    to: adminEmail,
    replyTo: booking.email,
    subject: "New Property Viewing Request",
    text: `
New viewing request received.

Name: ${booking.name}
Email: ${booking.email}
Phone: ${booking.phone}
Preferred Date: ${booking.preferredDate}

Message:
${booking.message}
    `,
    html: `
      <h2>New Property Viewing Request</h2>
      <p><strong>Name:</strong> ${escapeHtml(booking.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(booking.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(booking.phone)}</p>
      <p><strong>Preferred Date:</strong> ${escapeHtml(booking.preferredDate)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(booking.message).replace(/\n/g, "<br>")}</p>
    `,
  });
}
