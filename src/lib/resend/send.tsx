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
    const resend = new Resend(process.env.RESEND_API_KEY);

    const cleanedForm = {
        name: DOMPurify.sanitize(form.name),
        email: DOMPurify.sanitize(form.email),
        company: DOMPurify.sanitize(form.company),
        message: DOMPurify.sanitize(form.message),
    };

    await resend.emails.send({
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
}