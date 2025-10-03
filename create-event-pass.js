import dotenv from "dotenv";
dotenv.config();
import { httpClient } from "./client.js";
import { getClassId } from "./utils/class-id.js";

const baseUrl = process.env.GOOGLE_WALLET_API_URL;

const eventId = "ufc_new7";

const classId = getClassId(eventId);

/**
 * GOOGLE WALLET CLASS
 */

export async function createEventPassClass() {
  const ticketClass = {
    id: classId,
    issuerName: "Xtraseats demo demo",
    // reviewStatus: "DRAFT",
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
      },
      contentDescription: {
        defaultValue: { language: "en-US", value: "Logo Xtra" },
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
          value: "Venue",
        },
      },
      address: {
        defaultValue: {
          language: "en-US",
          value: "Mechoopda Event Center 129850",
        },
      },
    },
    dateTime: {
      doorsOpen: "2026-07-23T08:30:00Z",
      start: "2026-07-23T12:00:00Z",
      end: "2026-07-25T12:15:00Z",
      customDoorsOpenLabel: {
        defaultValue: {
          language: "en-US",
          value: "$Doors_Open@",
        },
      },
    },
    confirmationCodeLabel: "CONFIRMATION_CODE",
    seatLabel: "SEAT",
    rowLabel: "ROW",
    sectionLabel: "SECTION",
    gateLabel: "GATE",
    allowMultipleUsersPerObject: true,
    enableSmartTap: true,
    hexBackgroundColor: "#F0F6FF",
    // heroImage: {
    //   sourceUri: {
    //     uri: "https://media.istockphoto.com/id/1317323736/photo/a-view-up-into-the-trees-direction-sky.jpg?s=612x612&w=0&k=20&c=i4HYO7xhao7CkGy7Zc_8XSNX_iqG0vAwNsrH1ERmw2Q=",
    //   },
    //   contentDescription: {
    //     defaultValue: { language: "en-US", value: "Hero hero" },
    //   },
    // },
    textModulesData: [
      {
        id: "event_details",
        header: "Event Details",
        body: "Join the chess event and track your points.",
      },
    ],
    linksModuleData: {
      uris: [
        {
          id: "dashboard_link",
          uri: "https://stage-dashboard.xtraseats.com/orders/286/details",
          description: "View Your Order",
        },
      ],
    },
    imageModulesData: [
      {
        id: "event_banner",
        mainImage: {
          sourceUri: {
            uri: "https://cdn.pixabay.com/photo/2017/11/14/00/28/wormwood-some-competition-2947198_1280.jpg",
            description: "This is your main image",
          },
          contentDescription: {
            defaultValue: { language: "en-US", value: "Event Banner" },
          },
        },
      },
    ],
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
