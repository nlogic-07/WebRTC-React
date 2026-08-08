const express = require("express");
const app = express();
const cors = require("cors");
const { Server } = require("socket.io");

const http = require("http");
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  }),
);
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"],
  },
});

const connectedSockets = [
  //username , socketId
];

const offers = [
  //offer
  //offererUserName
  //offererIceCandidate
  //answer
  //answererUserName
  //answererIceCandidate
];

io.on("connection", (socket) => {
  const userName = socket.handshake.auth.userName;
  const password = socket.handshake.auth.password;

  connectedSockets.push({
    socketId: socket.id,
    userName,
  });
});

if (offers.length) {
  socket.emit("availableOffers", offers);
}

socket.on("newOffer", (newOffer) => {
  offers.push({
    offer: newOffer,
    offererUserName: userName,
    offererIceCandidate: [],
    answer: null,
    answererUserName: null,
    answererIceCandidate: [],
  });

  //sending this offer to all other except caller

  (socket.broadcast, emit("newOfferAwaiting", offers.slice(-1)));
});

server.listen("9090", () => {
  console.log("Server listening to port 9090");
});
