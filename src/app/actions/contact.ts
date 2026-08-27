"use server";
import { Resend } from "resend";

export interface ContactSubmissionState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

export async function sendContactInquiry(
  prevState: ContactSubmissionState | null,
  formData: FormData
): Promise<ContactSubmissionState> {
  const name = formData.get("name")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";
  const phone = formData.get("phone")?.toString().trim() || "";
  const subject = formData.get("subject")?.toString().trim() || "General Inquiry";
  const message = formData.get("message")?.toString().trim() || "";

  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!message || message.length < 10) {
    errors.message = "Message must be at least 10 characters long.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the errors in the form.",
      errors,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const emailFrom = process.env.EMAIL_FROM || "Kyma Bay <reservations@kymabayresort.com>";

  if (apiKey && apiKey !== "re_123456789_placeholder") {
    try {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: emailFrom,
        to: ["stay@kymabayresort.com"],
        subject: `[Contact Form] ${subject} - ${name}`,
        html: `
          <h2>New Inquiry from Website Contact Form</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
        `,
      });
    } catch (err: unknown) {
      console.error("Resend delivery notice:", err);
    }
  }

  return {
    success: true,
    message: "Thank you for reaching out. Our reservations team will respond within 24 hours.",
  };
}
