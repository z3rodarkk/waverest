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

        // Basic validation and sanitization
        const cleanedForm = {
            name: escapeHtml(form.name.trim().slice(0, 100)),
            email: form.email.trim().slice(0, 254), // Email max length
            company: escapeHtml(form.company.trim().slice(0, 100)),
            message: escapeHtml(form.message.trim().slice(0, 2000)),
        };

        const result = await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "waverest.contact@gmail.com",
            subject: `New message from ${cleanedForm.name}`,
            html: `
          <p><strong>Name:</strong> ${cleanedForm.name}</p>
          <p><strong>Email:</strong> ${cleanedForm.email}</p>
          <p><strong>Company:</strong> ${cleanedForm.company}</p>
          <p><strong>Message:</strong></p>
          <p>${cleanedForm.message}</p>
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