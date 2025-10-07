import { generateObjectId } from "./utils/generate-object-id.js";
import { getClassId } from "./utils/class-id.js";

const eventId = "ufc_new10";
const classId = getClassId(eventId);

// --------------------------- GOOGLE WALLET OBJECT ---------------------------
export function createEventPassObject(email) {
  const objectId = generateObjectId(email, eventId);

  return {
    id: objectId,
    classId,
    smartTapRedemptionValue: objectId,
    state: "ACTIVE",
    hexBackgroundColor: "#F0F6FF",
    ticketHolderName: "Bunyod Lutfulloev",
    faceValue: {
      micros: "1283990000",
      currencyCode: "USD",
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
        header: "VIP Seat, Table 23, Seat 7",
        body: "$300",
        id: "myfield1",
      },
      // {
      //   header: "Label 2",
      //   body: "Some info 2",
      //   id: "myfield2",
      // },
      // {
      //   header: "Label 3",
      //   body: "Some info 3",
      //   id: "myfield3",
      // },
      // {
      //   header: "Label 4",
      //   body: "Some info 4",
      //   id: "myfield4",
      // },
      // {
      //   header: "Label 5",
      //   body: "Some info 5",
      //   id: "myfield5",
      // },
      // {
      //   header: "Label 6",
      //   body: "Some info 6",
      //   id: "myfield6",
      // },
    ],
  };
}
