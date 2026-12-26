// File: src/app/safuras/booking/actions.ts
'use server';

import { neon } from '@neondatabase/serverless';
import { randomUUID } from 'crypto';
import { Resend } from 'resend';

function getSql() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured.');
  return neon(process.env.DATABASE_URL);
}

function getResend() {
  if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not configured.');
  return new Resend(process.env.RESEND_API_KEY);
}

export async function createSafuraBooking(formData: FormData) {
  const firstName = formData.get('firstName') as string;
  const lastName = formData.get('lastName') as string;
  const phone = formData.get('phone') as string;
  const dateString = formData.get('date') as string;
  const street = formData.get('street') as string;
  const city = formData.get('city') as string;
  const state = formData.get('state') as string;
  const zip = formData.get('zip') as string;

  if (!firstName || !lastName || !phone || !street || !city || !state || !zip || !dateString) {
    return { error: 'All fields are required to secure your booking.' };
  }

  const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
  if (!phoneRegex.test(phone)) {
    return { error: 'Invalid phone format. Please provide a valid US phone number.' };
  }

  const fullAddress = `${street.trim()}, ${city.trim()}, ${state.toUpperCase().trim()} ${zip.trim()}`;
  const requestedDate = new Date(dateString);

  try {
    const sql = getSql();
    const bookingId = randomUUID();

    await sql`
      INSERT INTO "SafuraBooking" ("id", "firstName", "lastName", "phone", "address", "date")
      VALUES (
        ${bookingId},
        ${firstName.trim()},
        ${lastName.trim()},
        ${phone},
        ${fullAddress},
        ${requestedDate.toISOString()}
      )
    `;

    const resend = getResend();
    await resend.emails.send({
      from: 'Henna Booking <info@growsharecapital.org>',
      to: 'info@growsharecapital.org',
      subject: `New Henna Booking Request from ${firstName} ${lastName}!`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #8A3A3A;">New Booking Request Received!</h2>
          <p>You have a new henna appointment request. Here are the details:</p>
          <table style="width: 100%; max-width: 500px; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Name:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${firstName} ${lastName}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Requested Date:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${requestedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Location:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${fullAddress}</td>
            </tr>
          </table>
          <p style="margin-top: 30px; font-size: 12px; color: #777;">
            Please contact the client at ${phone} to confirm their time and design.
          </p>
        </div>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to save booking or send email:', error);
    return { error: 'Failed to process booking. Please try again.' };
  }
}

export async function getSafuraBookings() {
  try {
    const sql = getSql();
    const data = await sql`
      SELECT * FROM "SafuraBooking"
      ORDER BY "createdAt" DESC
    `;
    return { success: true, data };
  } catch (error) {
    console.error('Error fetching Safura Bookings from Neon:', error);
    return { success: false, data: [] };
  }
}
