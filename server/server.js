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

io.on("connection", (socket) => {
  const userName = socket.handshake.auth.userName;
  const password = socket.handshake.auth.password;

  connectedSockets.push({
    socketId: socket.id,
    userName,
  });
});

server.listen("9090", () => {
  console.log("Server listening to port 9090");
});
