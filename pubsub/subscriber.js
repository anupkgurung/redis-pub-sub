import client from "../client.js";

async function connectClient() {
  client.on("error", (err) => console.log(err));
  await client.connect();
  console.log("redis connected");
}

async function subscribeToTopic(topic) {
  await client.subscribe(topic, (msg) => {
    console.log(msg);
  });
}

async function pSubscribeToTopic(topic) {
  await client.pSubscribe(topic, (msg) => {
    console.log(msg);
  });
}
connectClient();

subscribeToTopic("users");
subscribeToTopic("teams");
subscribeToTopic("devices");
pSubscribeToTopic("anything.*");
