import app from "./app";
import { logger } from "./lib/logger";
import { db, usersTable } from "@workspace/db";
import { hashPassword } from "./lib/auth";

async function seedAdminIfNeeded() {
  const email = process.env["ADMIN_EMAIL"];
  const password = process.env["ADMIN_PASSWORD"];

  if (!email || !password) return;

  const [existing] = await db.select().from(usersTable).limit(1);
  if (existing) return;

  const passwordHash = await hashPassword(password);
  await db.insert(usersTable).values({ email, passwordHash });
  logger.info({ email }, "Admin account seeded from environment variables");
}

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

seedAdminIfNeeded().catch((err) =>
  logger.error({ err }, "Failed to seed admin account"),
);

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
});
