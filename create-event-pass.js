import dotenv from "dotenv";
dotenv.config();
import { httpClient } from "./client.js";
import { getClassId } from "./utils/class-id.js";

const baseUrl = process.env.GOOGLE_WALLET_API_URL;

const eventId = "ufc_new10";

const classId = getClassId(eventId);

/**
 * GOOGLE WALLET CLASS
 */

export async function createEventPassClass() {
  const ticketClass = {
    id: classId,
    issuerName: "Xtraseats demo demo",
    reviewStatus: "UNDER_REVIEW",
    countryCode: "US",
    eventName: {
      defaultValue: {
        language: "en-US",
        value: "PureCombat: Spirit Warrior II",
      },
    },
    eventId: eventId,
    logo: {
      sourceUri: {
        uri: "https://cdn.prod.website-files.com/680fc4f52456754b207ae1fd/68400704605f8cfaecdcc4b5_icon-xtraseats%201x.png",
        description: "Logo Xtra",
      },
    },
    wideLogo: {
      sourceUri: {
        uri: "https://cdn.prod.website-files.com/680fc4f52456754b207ae1fd/6846cfb4217851356f8e01c8_black-xtraseats.png",
      },
      contentDescription: {
        defaultValue: { language: "en-US", value: "Wide logo Xtra" },
      },
    },
    venue: {
      name: {
        defaultValue: {
          language: "en-US",
          value: "Mechoopda Event Center",
        },
      },
      address: {
        defaultValue: {
          language: "en-US",
          value: "New York, US 1234",
        },
      },
    },
    dateTime: {
      doorsOpen: "2025-08-03T09:00:00Z",
      start: "2025-08-03T09:30:00Z",
      end: "2025-08-03T18:00:00Z",
    },
    seatLabel: "SEAT",
    allowMultipleUsersPerObject: true,
    enableSmartTap: true,
    hexBackgroundColor: "#F0F6FF",
    textModulesData: [
      {
        id: "event_details",
        header: "Event Details",
        body: "Some other details of the event",
      },
    ],
    linksModuleData: {
      uris: [
        {
          id: "event_link",
          uri: "https://checkout.xtraseats.com/events/fight-sports-08d7",
          description: "Buy tickets",
        },
      ],
    },
    imageModulesData: [
      {
        id: "event_banner",
        mainImage: {
          sourceUri: {
            uri: "https://xtraseats-files.s3.amazonaws.com/events/01JXZ3A308G267M9MEAFW59MWE.png",
            description: "Event Banner",
          },
        },
      },
    ],
    appLinkData: {
      webAppLinkInfo: {
        appTarget: {
          targetUri: {
            id: "app_url",
            uri: "https://xtraseats.com/",
            description: "Ticketing platform website",
          },
        },
      },
    },
  };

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
