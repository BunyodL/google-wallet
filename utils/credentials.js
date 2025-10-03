import fs from "node:fs";
import dotenv from "dotenv";
dotenv.config();

const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;

export function getCredentials() {
  return JSON.parse(fs.readFileSync(credentialsPath, "utf-8"));
}
