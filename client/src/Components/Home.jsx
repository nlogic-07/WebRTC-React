import React, { useEffect, useState } from "react";
import socketConnection from "../webrtcUtilities/socketConnection";
const Home = ({
  callStatus,
  updateCallStatus,
  localStream,
  setLocalStream,
  remoteStream,
  setRemoteStream,
  peerConnection,
  setPeerConnection,
  userName,
  setUserName,
  offerData,
  setOfferData,
}) => {
  const [joined, setJoined] = useState(false);
  const [typeOfCall, setTypeOfCall] = useState();
  const [availableCalls, setAvailableCalls] = useState([]);

  useEffect(() => {
    if (joined) {
      const userName = prompt("Enter UserName");
      setUserName(userName);

      const socket = socketConnection(userName);
    }
  }, [joined]);

  if (!joined) {
    return (
      <div>
        <button onClick={() => setJoined(true)}>Join</button>
      </div>
    );
  }

  return (
    <div>
      <div>
        <h1>{userName}</h1>

        <div>
          <h2>Make a call</h2>
          <button>Start Call</button>
        </div>

        <div>
          <h2>Available Calls</h2>
        </div>
      </div>
    </div>
  );
};

export default Home;
