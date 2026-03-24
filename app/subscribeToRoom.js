import { subscriberClient } from "../client.js";

export async function subscribeToRoom(topic) {
  console.log("subscribed to topic=====", topic);
  await subscriberClient.subscribe(topic, (msg) => {
    console.log(msg);
  });
}
