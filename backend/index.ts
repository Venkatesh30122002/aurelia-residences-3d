
import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { bookingRoutes } from "./src/routes/booking";

const app = new Elysia()
  .use(
    cors({
      origin: "http://localhost:3000",
      methods: ["GET", "POST"],
    })
  )
  .use(bookingRoutes)
  .get("/", () => {
    return {
      success: true,
      message: "Aurelia Residences Backend is running!",
    };
  })
  .get("/health", () => {
    return {
      status: "UP",
      service: "Aurelia Backend",
    };
  })
  .listen(4000);

console.log(
  `Backend running at http://localhost:${app.server?.port}`
);
