"use server";

import { Resend } from "resend";

type ContactForm = {
    name: string;
    email: string;
    company: string;
    message: string;
};

// Simple HTML escaping for server-side sanitization
function escapeHtml(text: string): string {
    const map: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
}

export default async function sendEmail(form: ContactForm) {
    try {
        const apiKey = process.env.RESEND_API_KEY;

        if (!apiKey) {
            console.error("RESEND_API_KEY is not configured");
            return { success: false, error: "Email service not configured" };
        }

        const resend = new Resend(apiKey);

        // Server-side email format validation (bypasses client-side type="email")
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email.trim())) {
            return { success: false, error: "Invalid email address" };
        }

        // Basic validation and sanitization
        const cleanedForm = {
            name: escapeHtml(form.name.trim().slice(0, 100)),
            email: escapeHtml(form.email.trim().slice(0, 254)),
            company: escapeHtml(form.company.trim().slice(0, 100)),
            message: escapeHtml(form.message.trim().slice(0, 2000)),
        };

        const result = await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "waverest.contact@gmail.com",
            subject: `New contact from ${cleanedForm.name}`,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="margin: 0; padding: 0; background: #0a0f1a; font-family: system-ui, -apple-system, sans-serif;">
                    <div style="background: #0a0f1a; color: #e2e8f0; padding: 40px 20px; min-height: 100vh;">
                        <div style="max-width: 600px; margin: 0 auto; background: #0d1521; padding: 32px; border-radius: 8px; border: 1px solid #1e293b;">
                            <h2 style="color: #22d3ee; margin-top: 0; margin-bottom: 24px;">New Contact Message</h2>
                            <p style="margin: 8px 0;"><strong style="color: #38bdf8;">Name:</strong> ${cleanedForm.name}</p>
                            <p style="margin: 8px 0;"><strong style="color: #38bdf8;">Email:</strong> ${cleanedForm.email}</p>
                            <p style="margin: 8px 0;"><strong style="color: #38bdf8;">Company:</strong> ${cleanedForm.company}</p>
                            <p style="margin: 16px 0 8px 0;"><strong style="color: #38bdf8;">Message:</strong></p>
                            <p style="background: #162032; padding: 16px; border-radius: 6px; border-left: 3px solid #22d3ee; margin: 0;">${cleanedForm.message}</p>
                        </div>
                    </div>
                </body>
                </html>
            `,
        });

        if (result.error) {
            console.error("Resend API error:", result.error);
            return { success: false, error: result.error.message };
        }

        return { success: true };
    } catch (error) {
        console.error("Failed to send email:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error"
        };
    }
}