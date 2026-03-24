import { publisherClient } from "../client.js";

export async function publishToRoom(topic, msg) {
  console.log("published msg =====", msg + "to topic " + topic);
  await publisherClient.publish(topic, msg);
}
