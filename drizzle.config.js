// drizzle.config.js
import { config as loadEnv } from "dotenv";
import { resolve } from "path";
import { defineConfig } from "drizzle-kit";

// Force load .env
loadEnv({ path: resolve("./.env.local") });

// console.log("DB URL from drizzle.config.js:", process.env.DATABASE_URL);

export default defineConfig({
  dialect: "postgresql",
  schema: "./configs/schema.js",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.NEXT_PUBLIC_DATABASE_URL,
  },
});
