import dotenv from "dotenv";
dotenv.config();

export function getEventId() {
  return process.env.EVENT_ID;
}
