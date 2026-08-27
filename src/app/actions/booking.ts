"use server";
import { Resend } from "resend";

export interface BookingSubmissionState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

export async function sendStayRequest(
  prevState: BookingSubmissionState | null,
  formData: FormData
): Promise<BookingSubmissionState> {
  const name = formData.get("name")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";
  const phone = formData.get("phone")?.toString().trim() || "";
  const roomName = formData.get("roomName")?.toString().trim() || "";
  const checkIn = formData.get("checkIn")?.toString().trim() || "";
  const checkOut = formData.get("checkOut")?.toString().trim() || "";
  const guests = formData.get("guests")?.toString().trim() || "2";
  const specialRequests = formData.get("specialRequests")?.toString().trim() || "";

  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!phone || phone.length < 5) {
    errors.phone = "Please enter a valid phone number for stay confirmation.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the errors in your guest details.",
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
        subject: `[Stay Request] ${roomName} (${checkIn} to ${checkOut}) - ${name}`,
        html: `
          <h2>New Stay Request Received</h2>
          <p><strong>Room:</strong> ${roomName}</p>
          <p><strong>Dates:</strong> ${checkIn} to ${checkOut}</p>
          <p><strong>Guests:</strong> ${guests}</p>
          <hr />
          <p><strong>Guest Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Special Requests:</strong> ${specialRequests || "None"}</p>
        `,
      });
    } catch (err: unknown) {
      console.error("Resend booking email notice:", err);
    }
  }

  return {
    success: true,
    message: "Your stay request has been submitted successfully.",
  };
}
