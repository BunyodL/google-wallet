import jwt from "jsonwebtoken";
import { getCredentials } from "./credentials.js";

export function createJWT(payload) {
  return jwt.sign(payload, getCredentials().private_key, {
    algorithm: "RS256",
  });
}
