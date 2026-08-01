"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@heroui/react";
import { Input as HeroInput } from "@heroui/react";
import { ArrowRight } from "lucide-react";
import triggerResend from "@/lib/resend/send";

function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
  name,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  name?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold text-sky-200">
        {label}
        {required && <span className="text-cyan-400 ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-4 py-3 rounded-xl bg-[#162032] border border-cyan-500/20 text-sky-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 text-sm"
      />
    </div>
  );
}

function Textarea({
  label,
  placeholder,
  value,
  onChange,
  required,
  rows = 5,
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={label} className="text-sm font-semibold text-sky-200">
        {label}
        {required && <span className="text-cyan-400 ml-1">*</span>}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={rows}
        className="w-full px-4 py-3 rounded-xl bg-[#162032] border border-cyan-500/20 text-sky-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 text-sm resize-none"
      />
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sending, setSending] = useState(false);

  const set = (key: keyof typeof form) => (val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted", form);

    if (!form.name || !form.email || !form.message) {
      console.log("Validation failed", { name: form.name, email: form.email, message: form.message });
      return;
    }

    console.log("Starting send...");
    setSending(true);

    try {
      console.log("Calling triggerResend...");
      const result = await triggerResend(form);
      console.log("Result:", result);

      if (result.success) {
        alert("Message sent! We'll get back to you within 24 hours.");
        setForm({ name: "", email: "", company: "", message: "" });
      } else {
        alert(`Failed to send message: ${result.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("Failed to send message. Please try again later.");
    } finally {
      setSending(false);
    }
  };


  return (

    <Card className="p-8" hover={false}>
      <h2 className="text-xl font-bold text-white mb-1">Send us a message</h2>
      <p className="text-sm text-slate-400 mb-8">
        Fill in the form and we'll get back to you within one business day.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-wrap gap-5">
          <div className="flex-1 min-w-[240px]">
            <Input
              label="Your name"
              placeholder="Alex Johnson"
              value={form.name}
              onChange={set("name")}
              required
            />
          </div>
          <div className="flex-1 min-w-[240px]">
            <Input
              label="Email address"
              type="email"
              placeholder="alex@company.com"
              value={form.email}
              onChange={set("email")}
              required
            />
          </div>
        </div>
        <Input
          label="Company"
          placeholder="Acme Inc. (optional)"
          value={form.company}
          onChange={set("company")}
        />
        <Textarea
          label="Tell us about your project"
          placeholder="What are you building? What's your timeline and budget? Any technical constraints?"
          value={form.message}
          onChange={set("message")}
          required
          rows={6}
        />
        <div className="pt-1">
          <Button
            type="submit"
            size="lg"
            isDisabled={sending}
            className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 font-semibold"
          >
            {sending ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Send message <ArrowRight size={16} />
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
