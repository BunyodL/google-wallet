import crypto from "crypto";
import dotenv from "dotenv";
dotenv.config();

const issuerId = process.env.GOOGLE_ISSUER_ID;

export function generateObjectId(email, eventId) {
  const safeEmail = email.replace(/[^\w.-]/g, "_");
  const hash = crypto
    .createHash("sha256")
    .update(`${safeEmail}.${eventId}`)
    .digest("hex")
    .slice(0, 20);

  return `${issuerId}.${hash}`;
}
