// File: src/app/actions.ts
'use server';

import Stripe from 'stripe';
import * as admin from 'firebase-admin';
import { dbAdmin } from '@/lib/firebase-admin';

function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error('Stripe secret key is not configured.');
  }
  return new Stripe(secretKey, { apiVersion: '2024-06-20' });
}

async function sendWebDevNotificationEmail(details: {
  name: string;
  email: string;
  phone: string;
  planName: string;
  monthlyPrice: number;
  processingFee: number;
}) {
  const { name, email, phone, planName, monthlyPrice, processingFee } = details;
  if (!dbAdmin) return { success: false };

  try {
    await dbAdmin.collection('mail').add({
      to: 'info@growsharecapital.org',
      message: {
        subject: `Web Dev Checkout Initiated: ${planName} by ${name}`,
        html: `
          <h1>New Web Infrastructure Checkout</h1>
          <p>A client is proceeding to Stripe to subscribe to a web development plan on services.growsharecapital.org.</p>
          <h2>Client Details:</h2>
          <ul>
            <li><strong>Name:</strong> ${name}</li>
            <li><strong>Email:</strong> ${email}</li>
            <li><strong>Phone:</strong> ${phone}</li>
          </ul>
          <h2>Plan Details:</h2>
          <ul>
            <li><strong>Plan:</strong> ${planName}</li>
            <li><strong>Base Price:</strong> $${monthlyPrice.toFixed(2)} / month</li>
            <li><strong>Processing Fee:</strong> $${processingFee.toFixed(2)} / month</li>
            <li><strong>Total Recurring:</strong> $${(monthlyPrice + processingFee).toFixed(2)} / month</li>
          </ul>
        `,
      },
    });
    return { success: true };
  } catch {
    return { success: false };
  }
}

async function sendWebDevOnboardingEmail(details: {
  companyName: string;
  currentWebsite: string;
  projectBrief: string;
}) {
  const { companyName, currentWebsite, projectBrief } = details;
  if (!dbAdmin) return { success: false };

  try {
    await dbAdmin.collection('mail').add({
      to: 'info@growsharecapital.org',
      message: {
        subject: `ACTION REQUIRED: New Web Dev Project Brief from ${companyName}`,
        html: `
          <h1>New Web Project Brief Submitted</h1>
          <p>A client subscribed on services.growsharecapital.org and submitted their onboarding brief.</p>
          <h2>Project Details:</h2>
          <ul>
            <li><strong>Company Name:</strong> ${companyName}</li>
            <li><strong>Current Website:</strong> ${currentWebsite || 'None provided'}</li>
          </ul>
          <h2>Project Brief / Goals:</h2>
          <p style="padding: 15px; background-color: #f5f5f5; border-left: 4px solid #D4AF37;">
            ${projectBrief}
          </p>
        `,
      },
    });
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function createWebDevSubscriptionSession(details: {
  name: string;
  email: string;
  phone: string;
  planName: string;
  monthlyPrice: number;
  returnUrl: string;
}) {
  const { name, email, phone, planName, monthlyPrice, returnUrl } = details;

  if (!dbAdmin) return { error: 'Database not configured.' };

  try {
    const stripe = getStripe();
    const existingCustomers = await stripe.customers.list({ email, limit: 1 });
    let customer;
    if (existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
      if (!customer.phone && phone) {
        customer = await stripe.customers.update(customer.id, { phone });
      }
    } else {
      customer = await stripe.customers.create({ name, email, phone });
    }

    const processingFeeInCents = Math.round((monthlyPrice * 0.029 + 0.3) * 100);

    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      mode: 'subscription',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `GrowShare Web Infrastructure: ${planName}`,
              description: 'Managed Cloud Run Hosting & Custom Engineering',
            },
            unit_amount: monthlyPrice * 100,
            recurring: { interval: 'month' },
          },
          quantity: 1,
        },
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Platform Processing Fee',
              description: 'Standard 2.9% + $0.30 processing fee',
            },
            unit_amount: processingFeeInCents,
            recurring: { interval: 'month' },
          },
          quantity: 1,
        },
      ],
      success_url: `${returnUrl}?success=true&plan=${encodeURIComponent(planName)}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: returnUrl,
      metadata: {
        cartType: 'Web-Dev-Subscription',
        planName,
        customerPhone: phone,
      },
    });

    await dbAdmin.collection('web_dev_subscriptions').add({
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      plan: planName,
      baseAmount: monthlyPrice,
      processingFee: processingFeeInCents / 100,
      totalMonthly: monthlyPrice + processingFeeInCents / 100,
      status: 'pending_checkout',
      stripeCheckoutSessionId: session.id,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    await sendWebDevNotificationEmail({
      name,
      email,
      phone,
      planName,
      monthlyPrice,
      processingFee: processingFeeInCents / 100,
    });

    return { url: session.url };
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Failed to initialize subscription checkout.';
    return { error: message };
  }
}

export async function submitWebDevOnboarding(details: {
  sessionId: string | null;
  companyName: string;
  currentWebsite: string;
  projectBrief: string;
}) {
  if (!dbAdmin) return { success: false, error: 'Database not configured.' };

  try {
    await dbAdmin.collection('web_dev_onboarding').add({
      ...details,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    await sendWebDevOnboardingEmail({
      companyName: details.companyName,
      currentWebsite: details.currentWebsite,
      projectBrief: details.projectBrief,
    });

    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to submit brief.';
    return { success: false, error: message };
  }
}
