const express = require("express");
const app = express();
const cors = require("cors");
const { Server } = require("socket.io");

const http = require("http");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: ["http:localhost:5173"],
    methods: ["GET", "POST"],
  },
});

const connectedSockets = [
  //username , socketId
];

io.on("connection", (socket) => {});

server.listen("9090", () => {
  console.log("Server listening to port 9090");
});
