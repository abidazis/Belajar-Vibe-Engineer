import { Elysia, t } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .get("/", () => ({
    status: "success",
    message: "Elysia server is running with Bun, Drizzle, and MySQL!",
  }))
  .get("/users", async () => {
    try {
      const allUsers = await db.select().from(users);
      return {
        status: "success",
        data: allUsers,
      };
    } catch (error: any) {
      return {
        status: "error",
        message: error.message,
      };
    }
  })
  .post(
    "/users",
    async ({ body }) => {
      try {
        await db.insert(users).values({
          name: body.name,
          email: body.email,
        });
        return {
          status: "success",
          message: "User created successfully",
        };
      } catch (error: any) {
        return {
          status: "error",
          message: error.message,
        };
      }
    },
    {
      body: t.Object({
        name: t.String(),
        email: t.String(),
      }),
    }
  )
  .listen(3000);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`
);
