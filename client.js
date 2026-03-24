import { createClient } from "redis";

const subscriberClient = createClient({
  url: "redis://localhost:6379",
}); // This can run without URL as well.
subscriberClient.on("error", (err) => console.error("Redis Error:", err));

const publisherClient = createClient({
  url: "redis://localhost:6379",
}); // This can run without URL as well.
publisherClient.on("error", (err) => console.error("Redis Error:", err));

await Promise.all([subscriberClient.connect(), publisherClient.connect()]);

export { subscriberClient, publisherClient };
