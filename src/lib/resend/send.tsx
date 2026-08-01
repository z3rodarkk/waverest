"use server";

import { Resend } from "resend";
import DOMPurify from "isomorphic-dompurify";

type ContactForm = {
    name: string;
    email: string;
    company: string;
    message: string;
};

export default async function sendEmail(form: ContactForm) {
    try {
        const apiKey = process.env.RESEND_API_KEY;

        if (!apiKey) {
            console.error("RESEND_API_KEY is not configured");
            return { success: false, error: "Email service not configured" };
        }

        const resend = new Resend(apiKey);

        const cleanedForm = {
            name: DOMPurify.sanitize(form.name),
            email: DOMPurify.sanitize(form.email),
            company: DOMPurify.sanitize(form.company),
            message: DOMPurify.sanitize(form.message),
        };

        const result = await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "waverest.contact@gmail.com",
            subject: `New message from ${cleanedForm.name}`,
            html: `
          <p>Name: ${cleanedForm.name}</p>
          <p>Email: ${cleanedForm.email}</p>
          <p>Company: ${cleanedForm.company}</p>
          <p>Message: ${cleanedForm.message}</p>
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