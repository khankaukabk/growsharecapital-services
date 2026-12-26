// File: src/app/safuras/actions.ts
'use server';

import { Resend } from 'resend';
import { neon } from '@neondatabase/serverless';
import { revalidatePath } from 'next/cache';

function getSql() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured.');
  return neon(process.env.DATABASE_URL);
}

function getResend() {
  if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not configured.');
  return new Resend(process.env.RESEND_API_KEY);
}

export async function createSafuraBooking(formData: FormData) {
  try {
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const phone = formData.get('phone') as string;
    const street = formData.get('street') as string;
    const city = formData.get('city') as string;
    const state = formData.get('state') as string;
    const zip = formData.get('zip') as string;
    const date = formData.get('date') as string;

    const sql = getSql();
    await sql`
      INSERT INTO safuras_bookings (first_name, last_name, phone, street, city, state, zip, event_date)
      VALUES (${firstName}, ${lastName}, ${phone}, ${street}, ${city}, ${state}, ${zip}, ${date})
    `;

    const resend = getResend();
    await resend.emails.send({
      from: 'Henna Bookings <info@growsharecapital.org>',
      to: 'info@growsharecapital.org',
      subject: `New Henna Booking: ${firstName} ${lastName}`,
      html: `
        <div style="font-family: sans-serif; color: #1C1917; max-width: 600px; margin: 0 auto; border: 1px solid #E5E7EB; border-top: 4px solid #8A3A3A; padding: 30px;">
          <h2 style="color: #8A3A3A; font-family: serif; margin-top: 0;">New Booking Request</h2>
          <p style="color: #57534E;">You have received a new henna appointment request from services.growsharecapital.org.</p>
          <div style="background-color: #FAF9F6; padding: 20px; border-radius: 2px; margin: 20px 0;">
            <p style="margin: 0 0 10px 0;"><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p style="margin: 0 0 10px 0;"><strong>Phone:</strong> ${phone}</p>
            <p style="margin: 0 0 10px 0;"><strong>Requested Date:</strong> ${date}</p>
            <p style="margin: 0;"><strong>Location:</strong><br/>${street}<br/>${city}, ${state} ${zip}</p>
          </div>
        </div>
      `,
    });

    revalidatePath('/safuras');
    return { success: true };
  } catch (error) {
    console.error('Booking Error:', error);
    return { error: 'Something went wrong while submitting your request.' };
  }
}

export async function getSafuraBookings() {
  try {
    const sql = getSql();
    const data = await sql`SELECT * FROM safuras_bookings ORDER BY event_date ASC`;
    return { success: true, data };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, data: [] };
  }
}

export async function updateBookingStatus(id: number, newStatus: string) {
  try {
    const sql = getSql();
    await sql`UPDATE safuras_bookings SET status = ${newStatus} WHERE id = ${id}`;
    return { success: true };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false };
  }
}

export async function joinWaitlist(name: string, phone: string, price: string) {
  try {
    const sql = getSql();
    await sql`
      INSERT INTO safuras_waitlist (name, phone, price)
      VALUES (${name}, ${phone}, ${price})
    `;
    return { success: true };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, error: 'Failed to join line.' };
  }
}

export async function getWaitlist() {
  try {
    const sql = getSql();
    const data = await sql`SELECT * FROM safuras_waitlist ORDER BY created_at ASC`;
    return { success: true, data };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, data: [] };
  }
}

export async function markCustomerDone(id: number) {
  try {
    const sql = getSql();
    await sql`UPDATE safuras_waitlist SET status = 'done' WHERE id = ${id}`;
    return { success: true };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false };
  }
}
