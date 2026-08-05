import { io } from "socket.io-client";

let socket;

const socketConnection = (userName) => {
  //if socket already exists
  if (socket && socket.connected) {
    return socket;
  }
  socket = io.connect("http://localhost:9090", {
    auth: {
      password: "x",
      userName,
    },
  });

  return socket;
};

export default socketConnection;
