
import { Elysia, t } from "elysia";
import { sendBookingEmail } from "../services/email.service";

export const bookingRoutes = new Elysia({
  prefix: "/api/bookings",
})
  .post(
    "/",
    async ({ body, set }) => {
      try {
        await sendBookingEmail(body);

        return {
          success: true,
          message: "Viewing request submitted successfully! Our team will contact you soon.",
        };
      } catch (error) {
       console.error("Booking email failed:", error);
console.error("SMTP error details:", JSON.stringify(error, Object.getOwnPropertyNames(error)));

        set.status = 503;

        return {
          success: false,
          message: "Unable to submit your request right now. Please try again later.",
        };
      }
    },
    {
      body: t.Object({
        name: t.String({
          minLength: 2,
          maxLength: 100,
        }),
        email: t.String({
          format: "email",
        }),
        phone: t.String({
          minLength: 10,
          maxLength: 15,
        }),
        preferredDate: t.String({
          minLength: 1,
        }),
        message: t.String({
          minLength: 5,
          maxLength: 1000,
        }),
      }),
    }
  );
