import { generateObjectId } from "./utils/generate-object-id.js";
import { getClassId } from "./utils/class-id.js";
import { getEventId } from "./utils/event-id.js";

const eventId = getEventId();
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
      micros: "924800000", // $1 === 1,000,000 micros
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
          value: "Multiple seats",
        },
      },
    },

    reservationInfo: {
      confirmationCode: "286",
    },

    textModulesData: [
      {
        header: "VIP Seat, Table 23, Seat 7",
        body: "$300",
        id: "myfield1",
      },
      {
        header: "VIP Seat, Table 23, Seat 6",
        body: "$300",
        id: "myfield2",
      },
      {
        header: "VIP Seat, Table 23, Seat 5",
        body: "$300",
        id: "myfield3",
      },
      {
        header: "Service Fee",
        body: "$24.80",
        id: "serviceFee",
      },
    ],
  };
}
