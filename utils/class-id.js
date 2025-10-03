import dotenv from "dotenv";
dotenv.config();

const issuerId = process.env.GOOGLE_ISSUER_ID;

export function getClassId(eventName = "stellar_fights") {
  return `${issuerId}.${eventName}`;
}
