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
    dateTime: {
      doorsOpen: "2025-08-03T09:00:00Z",
      start: "2025-08-03T09:30:00Z",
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
                      fieldPath: "class.dateTime.start",
                      dateFormat: "DATE_YEAR",
                    },
                  ],
                },
              },
              endItem: {
                firstValue: {
                  fields: [
                    {
                      fieldPath: "class.dateTime.doorsOpen",
                      dateFormat: "TIME_ONLY",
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
