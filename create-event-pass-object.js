import { generateObjectId } from "./utils/generate-object-id.js";
import { createJWT } from "./utils/create-jwt.js";
import { getCredentials } from "./utils/credentials.js";
import { getClassId } from "./utils/class-id.js";

const eventId = "ufc_new7";
const classId = getClassId(eventId);

// --------------------------- GOOGLE WALLET OBJECT ---------------------------
export async function createEventPassObject(email) {
  const objectId = generateObjectId(email, eventId);

  const eventObject = {
    id: objectId,
    classId,
    smartTapRedemptionValue: objectId,
    state: "ACTIVE",
    hexBackgroundColor: "#F0F6FF",
    // heroImage: {
    //   sourceUri: {
    //     uri: "https://greyball-uploaded-files.s3.amazonaws.com/events/01K4YK0YVHBS5N140VNP2R42N7.webp",
    //   },
    //   contentDescription: {
    //     defaultValue: { language: "en-US", value: "Event Hero Image" },
    //   },
    // },
    ticketHolderName: "Bunyod Lutfulloev",

    faceValue: {
      micros: "1283990000",
      currencyCode: "USD",
    },
    classReference: {
      customSeatLabel: {
        defaultValue: { language: "en-US", value: "Multiple_Seats" },
      },
    },
    barcode: {
      type: "QR_CODE",
      value: "https://stage-dashboard.xtraseats.com/orders/286/details",
    },

    seatInfo: {
      seat: {
        defaultValue: {
          language: "en-us",
          value: "VIP Seat, Table 23, Seat 7",
        },
      },
    },

    textModulesData: [
      {
        header: "Label 1",
        body: "Some info 1",
        id: "myfield1",
      },
      {
        header: "Label 2",
        body: "Some info 2",
        id: "myfield2",
      },
      {
        header: "Label 3",
        body: "Some info 3",
        id: "myfield3",
      },
      {
        header: "Label 4",
        body: "Some info 4",
        id: "myfield4",
      },
      {
        header: "Label 5",
        body: "Some info 5",
        id: "myfield5",
      },
      {
        header: "Label 6",
        body: "Some info 6",
        id: "myfield6",
      },
    ],
    imageModulesData: [
      {
        id: "event_banner",
        mainImage: {
          sourceUri: {
            uri: "https://media.istockphoto.com/id/1317323736/photo/a-view-up-into-the-trees-direction-sky.jpg?s=612x612&w=0&k=20&c=i4HYO7xhao7CkGy7Zc_8XSNX_iqG0vAwNsrH1ERmw2Q=",
            description: "Second photo from the object",
          },
          contentDescription: {
            defaultValue: { language: "en-US", value: "Some extra photo" },
          },
        },
      },
    ],
  };

  const claims = {
    iss: getCredentials().client_email,
    aud: "google",
    origins: [],
    typ: "savetowallet",
    payload: { eventTicketObjects: [eventObject] },
  };

  const token = createJWT(claims);
  return `https://pay.google.com/gp/v/save/${token}`;
}
