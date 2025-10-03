import dotenv from "dotenv";
dotenv.config();
import { httpClient } from "./client.js";
import { getClassId } from "./utils/class-id.js";

const baseUrl = process.env.GOOGLE_WALLET_API_URL;

const eventId = "ufc_new2";
const classId = getClassId(eventId);

/**
 * GOOGLE WALLET CLASS
 */

export async function createPassClass() {
  const genericClass = {
    id: classId,
    classTemplateInfo: {
      cardTemplateOverride: {
        cardRowTemplateInfos: [
          {
            twoItems: {
              startItem: {
                firstValue: {
                  fields: [{ fieldPath: 'object.textModulesData["points"]' }],
                },
              },
              endItem: {
                firstValue: {
                  fields: [{ fieldPath: 'object.textModulesData["contacts"]' }],
                },
              },
            },
          },
        ],
      },
      detailsTemplateOverride: {
        detailsItemInfos: [
          {
            item: {
              firstValue: {
                fields: [
                  { fieldPath: 'class.imageModulesData["event_banner"]' },
                ],
              },
            },
          },
          {
            item: {
              firstValue: {
                fields: [
                  { fieldPath: 'class.textModulesData["game_overview"]' },
                ],
              },
            },
          },
          {
            item: {
              firstValue: {
                fields: [
                  { fieldPath: 'class.linksModuleData.uris["official_site"]' },
                ],
              },
            },
          },
        ],
      },
    },
    imageModulesData: [
      {
        mainImage: {
          sourceUri: {
            uri: "https://media.istockphoto.com/id/183104619/photo/planet-earth-with-some-clouds-north-america-view.jpg?s=612x612&w=0&k=20&c=r-aVRiB0eRuTsCQSCsMkswuDWJKPNQzoeCSoWL83af8=",
          },
          contentDescription: {
            defaultValue: {
              language: "en-US",
              value: "Test Xtraseats 2025 Banner",
            },
          },
        },
        id: "event_banner",
      },
    ],
    textModulesData: [
      {
        header: "Some header text is being displayed",
        body: "Join the game and accumulate points in this badge by meeting other attendees in the event.",
        id: "game_overview",
      },
    ],
    linksModuleData: {
      uris: [
        {
          uri: "https://xtraseats.com/",
          description: "Official Xtraseats Website",
          id: "official_site",
        },
      ],
    },
  };

  try {
    await httpClient.request({
      url: `${baseUrl}/genericClass/${classId}`,
      method: "GET",
    });
    console.log("Class already exists.");
  } catch (err) {
    if (err.response && err.response.status === 404) {
      await httpClient.request({
        url: `${baseUrl}/genericClass`,
        method: "POST",
        data: genericClass,
      });
      console.log("Class created successfully.");
    } else {
      throw err;
    }
  }
}
