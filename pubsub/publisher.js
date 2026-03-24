import client from "../client.js";

async function connectClient() {
  client.on("error", (err) => console.log(err));
  await client.connect();
  console.log("redis connected");
}
async function publishToTopic(topic, message) {
  connectClient();
  await client.publish(topic, message);
}

publishToTopic("newTopic", "hellow topic");
