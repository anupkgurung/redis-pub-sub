/*
redis pub/sub in memory publishes and subscriber system.
it does not persist any message because it is in-memeory only. So if the publisher publishes a msg and no subscriber is active,  msg is gone.
*/
import { publishToRoom } from "./publishToRoom.js";
import { subscribeToRoom } from "./subscribeToRoom.js";

const roomname = process.argv[2];
const message = process.argv[3];

async function createChatRoom() {
  await callSubscriber(roomname);
  callPublisher(roomname, message);
}
function callSubscriber(topic) {
  subscribeToRoom(topic);
}
function callPublisher(topic, msg) {
  publishToRoom(topic, msg);
}

createChatRoom();
