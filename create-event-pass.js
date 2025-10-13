import dotenv from "dotenv";
dotenv.config();
import { httpClient } from "./client.js";
import { getClassId } from "./utils/class-id.js";
import { getEventId } from "./utils/event-id.js";

const baseUrl = process.env.GOOGLE_WALLET_API_URL;

const eventId = getEventId();

const classId = getClassId(eventId);

/**
 * GOOGLE WALLET CLASS
 */

const name = "Madison Square Garden";
const zip = "10001";
const city = "New York";
const state = "NY";
const country = "US";
const address = "4 Pennsylvania Plaza";

const fullAddress = `${name}, ${address}, ${city}, ${state} ${zip}, ${country}`;
const mapQuery = encodeURIComponent(fullAddress);

export async function createEventPassClass() {
  const ticketClass = {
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
          // value: "4 Pennsylvania Plaza, New York, NY 10001, US",
          value: "4 Pennsylvania Plaza",
        },
      },
    },
    dateTime: {
      doorsOpen: "2025-08-03T09:00:00Z",
      start: "2025-08-03T09:30:00Z",
      // end: "2025-08-03T18:00:00Z",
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
        id: "qr_code_details",
        header: "QR Code Details",
        body: "Some details of your qr code",
      },
    ],
    linksModuleData: {
      uris: [
        // {
        //   id: "google_maps_link",
        //   uri: `https://maps.google.com/?q=${mapQuery}`,
        //   description: "Google maps",
        // },
        {
          id: "event_link",
          uri: "https://checkout.xtraseats.com/events/fight-sports-08d7",
          description: "Buy tickets",
        },
      ],
    },
    // imageModulesData: [
    //   {
    //     id: "event_banner",
    //     mainImage: {
    //       sourceUri: {
    //         uri: "https://xtraseats-files.s3.amazonaws.com/events/01JXZ3A308G267M9MEAFW59MWE.png",
    //         description: "Event Banner",
    //       },
    //     },
    //   },
    // ],

    // appLinkData: {
    //   webAppLinkInfo: {
    //     appTarget: {
    //       targetUri: {
    //         id: "app_url",
    //         uri: "https://xtraseats.com/",
    //         description: "Ticketing platform website",
    //       },
    //     },
    //   },
    // },

    customConfirmationCodeLabel: {
      defaultValue: { language: "en-US", value: "Order №" },
    },

    classTemplateInfo: {
      // cardBarcodeSectionDetails: {
      //   firstTopDetail: {
      //     fieldSelector: {
      //       fields: [
      //         {
      //           fieldPath: "object.faceValue",
      //         },
      //       ],
      //     },
      //   },
      //   firstBottomDetail: {
      //     fieldSelector: {
      //       fields: [
      //         {
      //           fieldPath: "class.textModulesData['qr_code_details']",
      //         },
      //       ],
      //     },
      //   },
      // },

      // ====================== //

      cardTemplateOverride: {
        cardRowTemplateInfos: [
          // {
          //   twoItems: {
          //     startItem: {
          //       firstValue: {
          //         fields: [
          //           {
          //             fieldPath: "class.dateTime.start",
          //             dateFormat: "DATE_YEAR",
          //           },
          //         ],
          //       },
          //     },
          //     endItem: {
          //       firstValue: {
          //         fields: [
          //           {
          //             fieldPath: "class.dateTime.doorsOpen",
          //             dateFormat: "TIME_ONLY",
          //           },
          //         ],
          //       },
          //     },
          //   },
          // },
          {
            twoItems: {
              startItem: {
                firstValue: {
                  fields: [
                    {
                      fieldPath: "class.venue.name",
                    },
                  ],
                },
              },
              endItem: {
                firstValue: {
                  fields: [
                    {
                      fieldPath: "class.dateTime.start",
                      dateFormat: "DATE_YEAR",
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

      //  ====================== //

      // detailsTemplateOverride: {
      //   detailsItemInfos: [
      //     {
      //       item: {
      //         firstValue: {
      //           fields: [
      //             {
      //               fieldPath: "class.venue.address",
      //             },
      //           ],
      //         },
      //         secondValue: {
      //           fields: [
      //             {
      //               fieldPath: "object.hexBackgroundColor",
      //             },
      //           ],
      //         },
      //       },
      //     },
      //   ],
      // },

      // ====================== //

      listTemplateOverride: {
        firstRowOption: {
          fieldOption: {
            fields: [
              {
                fieldPath: "class.eventName",
              },
            ],
          },
        },
        secondRowOption: {
          fields: [
            {
              fieldPath: "object.barcode.value",
            },
          ],
        },
        thirdRowOption: {
          fields: [
            {
              fieldPath: "object.ticketHolderName",
            },
          ],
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
