import peerConfiguration from "./stunServers";
import socketConnection from "./socketConnection";

const createPeerConnection = (userName, typeOfCall) => {
  const user = "xyz";
  const socket = socketConnection(user);
  try {
    const peerConnection = new RTCPeerConnection(peerConfiguration);
    const remoteStream = new MediaStream();

    peerConnection.addEventListener("icecandidate", (e) => {
      console.log("Found an ice candidate");

      if (e.candidate) {
        socketConnection.emit("sendIceCandidateToSignalingServer", {
          iceCandidate: e.candidate,
          iceUserName: userName,
          didIoffer: typeOfCall === "offer",
        });
      }
    });

    peerConnection.addEventListener("track", (e) => {
      console.log("Got track from other peer");
      e.streams[0].getTracks().forEach((track) => {
        remoteStream.addTrack(track, remoteStream);
      });
    });

    return { peerConnection, remoteStream };
  } catch (err) {
    console.log(err);
  }
};

export default createPeerConnection;
