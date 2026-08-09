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
  //offererIceCandidate []
  //answer
  //answererUserName
  //answererIceCandidate []
];

io.on("connection", (socket) => {
  const userName = socket.handshake.auth.userName;
  const password = socket.handshake.auth.password;

  connectedSockets.push({
    socketId: socket.id,
    userName,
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

    socket.broadcast.emit("newOfferAwaiting", offers.slice(-1));
  });

  socket.on("newAnswer", (offerObj, ackFunction) => {
    console.log("Requested Offer :", offerObj.offererUserName);

    const socketToAnswer = connectedSockets.find(
      (s) => s.userName === offerObj.offererUserName,
    );

    if (!socketToAnswer) {
      console.log("Socket not found ");
      return;
    }
    const socketIdToAnswer = socketToAnswer.id;

    const offerToUpdate = offers.find(
      (o) => o.offererUserName === offerObj.offererUserName,
    );
    if (!offerToUpdate) {
      console.log("No offer To update");
    }

    ackFunction(offerToUpdate.offererIceCandidate);

    offerToUpdate.answer = offerObj.answer;
    offerToUpdate.answererUserName = offerObj.answererUserName;

    socket.to(socketIdToAnswer).emit("answerResponse", offerToUpdate);
  });

  socket.on("sendIceCandidateToSignalingServer", (iceCandidateObject) => {
    const { didIOffer, iceCandidate, iceUserName } = iceCandidateObject;

    if (didIOffer) {
      //this iceC is coming from offerer  sending this to answerer
      const offerInOffers = offers.find(
        (o) => o.offererUserName === iceUserName,
      );

      if (offerInOffers) {
        offerInOffers.offererIceCandidate.push(iceCandidate);

        if (offerInOffers.answererUserName) {
          const socketToSend = connectedSockets.find(
            (s) => s.userName === offerInOffers.answererUserName,
          );
          socket
            .to(socketToSend.id)
            .emit("receivedIceCandidateFromServer", iceCandidate);
        } else {
          console.log("Ice candidate received but could not find the answerer");
        }
      }
    } else {
      //this ice is coming from answerer sending to offeres
      const offerInOffers = offers.find(
        (o) => o.answererUserName === iceUserName,
      );

      if (!offerInOffers) {
        console.log(
          "Ice candidate received but no matching offer found for this answerer yet",
        );
        return;
      }
      const socketToSendTo = connectedSockets.find(
        (s) => s.userName === offerInOffers.offererUserName,
      );
      if (socketToSendTo) {
        socket
          .to(socketToSendTo.socketId)
          .emit("receivedIceCandidateFromServer", iceCandidate);
      } else {
        console.log("Ice Candidate recieved but could not find offerer");
      }
    }
  });
});

server.listen("9090", () => {
  console.log("Server listening to port 9090");
});
