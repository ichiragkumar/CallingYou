import path from "node:path";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: path.join(__dirname, "schema.prisma"),
  migrate: {
    async url() {
      const { config } = await import("dotenv");
      config({ path: path.join(__dirname, "..", ".env") });
      return process.env.DATABASE_URL!;
    },
  },
});
