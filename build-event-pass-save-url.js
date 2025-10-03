import { createEventPassObject } from "./create-event-pass-object.js";
import { createJWT } from "./utils/create-jwt.js";
import { getCredentials } from "./utils/credentials.js";

export const buildEventPassSaveUrl = (email) => {
  const eventObject = createEventPassObject(email);

  const claims = {
    iss: getCredentials().client_email,
    aud: "google",
    origins: [],
    typ: "savetowallet",
    payload: { eventTicketObjects: [eventObject] },
  };

  const token = createJWT(claims);
  return `https://pay.google.com/gp/v/save/${token}`;
};
