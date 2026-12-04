import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";

const hasDatabase = Boolean(process.env.DATABASE_URL);

describe("PostgreSQL baseline", () => {
  it.skipIf(!hasDatabase)("writes and reads a synthetic user", async () => {
    const { getPrisma } = await import("./prisma");
    const db = getPrisma();
    const id = randomUUID();
    const email = `db-check-${id}@example.invalid`;
    try {
      await db.user.create({ data: { id, name: "Database check", email } });
      const saved = await db.user.findUnique({ where: { email } });
      expect(saved?.id).toBe(id);
    } finally {
      await db.user.deleteMany({ where: { id } });
      await db.$disconnect();
    }
  });
});
