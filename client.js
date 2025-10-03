import { GoogleAuth } from "google-auth-library";
import { getCredentials } from "./utils/credentials.js";

export const httpClient = new GoogleAuth({
  credentials: getCredentials(),
  scopes: "https://www.googleapis.com/auth/wallet_object.issuer",
});
