import { generateObjectId } from "./utils/generate-object-id.js";
import { createJWT } from "./utils/create-jwt.js";
import { getCredentials } from "./utils/credentials.js";
import { getClassId } from "./utils/class-id.js";

const eventId = "ufc_new2";
const classId = getClassId(eventId);

// --------------------------- GOOGLE WALLET OBJECT ---------------------------
export async function createPassObject(email) {
  const objectId = generateObjectId(email, eventId);
  const genericObject = {
    id: objectId,
    classId,
    genericType: "GENERIC_TYPE_UNSPECIFIED",
    hexBackgroundColor: "#4bffa9",
    logo: {
      sourceUri: {
        uri: "https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      },
    },
    cardTitle: {
      defaultValue: {
        language: "en",
        value: "Stellar Fights 2025: Jones vs Reyes",
      },
    },
    subheader: { defaultValue: { language: "en", value: "Customer" } },
    header: { defaultValue: { language: "en", value: "Bunyod Lutfulloev" } },
    barcode: {
      type: "QR_CODE",
      value: "https://stage-dashboard.xtraseats.com/orders/286/details",
    },
    heroImage: {
      sourceUri: {
        uri: "https://greyball-uploaded-files.s3.amazonaws.com/events/01K4YK0YVHBS5N140VNP2R42N7.webp",
      },
    },
    textModulesData: [
      { header: "POINTS", body: "1234", id: "points" },
      { header: "CONTACTS", body: "20", id: "contacts" },
    ],
  };

  const claims = {
    iss: getCredentials().client_email,
    aud: "google",
    origins: [],
    typ: "savetowallet",
    payload: { genericObjects: [genericObject] },
  };

  const token = createJWT(claims);
  return `https://pay.google.com/gp/v/save/${token}`;
}
