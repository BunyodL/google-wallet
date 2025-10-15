import dotenv from "dotenv";
dotenv.config();
import { httpClient } from "./client.js";
import { getClassId } from "./utils/class-id.js";
import { getEventId } from "./utils/event-id.js";
import { buildEventTicketClass } from "./build-event-ticket-class.js";

const baseUrl = process.env.GOOGLE_WALLET_API_URL;

const eventId = getEventId();

const classId = getClassId(eventId);

/**
 * GOOGLE WALLET CLASS
 */

export async function createEventPassClass() {
  const ticketClass = buildEventTicketClass();

  try {
    await httpClient.request({
      url: `${baseUrl}/eventTicketClass/${classId}`,
      method: "GET",
    });
    console.log("Ticket class already exists.");
  } catch (err) {
    if (err.response && err.response.status === 404) {
      await httpClient.request({
        url: `${baseUrl}/eventTicketClass`,
        method: "POST",
        data: ticketClass,
      });
      console.log("Ticket class created successfully.");
    } else {
      throw err;
    }
  }
}
