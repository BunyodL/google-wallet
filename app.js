import express from "express";
import bodyParser from "body-parser";

const app = express();

import { createEventPassClass } from "./create-event-pass.js";
import { createEventPassObject } from "./create-event-pass-object.js";

// --------------------------- EXPRESS ROUTES ---------------------------
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.post("/", async (req, res) => {
  try {
    await createEventPassClass();
    const saveUrl = await createEventPassObject(req.body.email);
    res.send(
      `<a href='${saveUrl}' target="_blank"><img src='wallet-button.png'></a>`,
    );
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating Google Wallet pass.");
  }
});

app.listen(3000, () => console.log("App started on port 3000"));
