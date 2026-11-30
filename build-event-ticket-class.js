import { getClassId } from "./utils/class-id.js";
import { getEventId } from "./utils/event-id.js";

const eventId = getEventId();
const classId = getClassId(eventId);

export const buildEventTicketClass = () => {
  return {
    id: classId,
    issuerName: "Xtraseats demo demo",
    reviewStatus: "UNDER_REVIEW",
    countryCode: "US",
    eventName: {
      defaultValue: {
        language: "en-US",
        value: "DirtyCombat: Fight Sports",
      },
    },
    eventId: eventId,
    logo: {
      sourceUri: {
        uri: "https://cdn.prod.website-files.com/680fc4f52456754b207ae1fd/68e51d9c1357690344f5983f_Logo-icon.png",
        description: "Logo Xtra",
      },
    },
    wideLogo: {
      sourceUri: {
        uri: "https://cdn.prod.website-files.com/680fc4f52456754b207ae1fd/68e51d9c2e78266cb3fb532f_Logo-color.png",
      },
      contentDescription: {
        defaultValue: { language: "en-US", value: "Wide logo Xtra" },
      },
    },
    venue: {
      name: {
        defaultValue: {
          language: "en-US",
          value: "Madison Square Garden",
        },
      },
      address: {
        defaultValue: {
          language: "en-US",
          value: "4 Pennsylvania Plaza, New York, NY 10001, US",
        },
      },
    },
    seatLabel: "SEAT",
    allowMultipleUsersPerObject: true,
    enableSmartTap: true,
    hexBackgroundColor: "#F0F6FF",
    locations: [
      {
        latitude: 38.5613824,
        longitude: 68.7865856,
      },
    ],

    textModulesData: [
      {
        id: "event_date",
        header: "Event date",
        body: "Nov 22, 2025",
      },
      {
        id: "event_start_time",
        header: "Event start time",
        body: "Nov 22, 2025 at 12:00 PM | GMT-3",
      },
      {
        id: "doors_open",
        header: "Doors open",
        body: "12:00 PM",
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

    customConfirmationCodeLabel: {
      defaultValue: { language: "en-US", value: "Order #" },
    },

    classTemplateInfo: {
      cardTemplateOverride: {
        cardRowTemplateInfos: [
          {
            twoItems: {
              startItem: {
                firstValue: {
                  fields: [
                    {
                      fieldPath: "class.textModulesData['event_date']",
                    },
                  ],
                },
              },
              endItem: {
                firstValue: {
                  fields: [
                    {
                      fieldPath: "class.textModulesData['doors_open']",
                    },
                  ],
                },
              },
            },
          },
          {
            twoItems: {
              startItem: {
                firstValue: {
                  fields: [
                    {
                      fieldPath: "object.seatInfo.seat",
                    },
                  ],
                },
              },
              endItem: {
                firstValue: {
                  fields: [
                    { fieldPath: "object.reservationInfo.confirmationCode" },
                  ],
                },
              },
            },
          },
        ],
      },
    },
  };
};
