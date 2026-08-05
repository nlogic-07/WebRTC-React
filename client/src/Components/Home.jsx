import React, { useEffect, useState } from "react";
import socketConnection from "../webrtcUtilities/socketConnection";
import prepForCall from "../webrtcUtilities/prepForCall";
import createPeerConnection from "../webrtcUtilities/createPeerConn";
import { useNavigate } from "react-router-dom";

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

  const navigate = useNavigate();
  //4
  const initCall = async (typeOfCall) => {
    //seting localstream and gum

    await prepForCall(callStatus, updateCallStatus, setLocalStream);
    setTypeOfCall(typeOfCall);
  };

  //2
  useEffect(() => {
    if (joined) {
      const userName = prompt("Enter UserName");
      setUserName(userName);

      const socket = socketConnection(userName);
    }
  }, [joined]);

  //5
  //got media via gum , setup the peerConnection
  useEffect(() => {
    if (callStatus.haveMedia && !peerConnection) {
      const { peerConnection, remoteStream } = createPeerConnection(
        userName,
        typeOfCall,
      );

      setRemoteStream(remoteStream);
      setPeerConnection(peerConnection);
    }
  }, [callStatus.haveMedia]);

  //6

  //7
  // now we have gum and pc setup
  useEffect(() => {
    if (remoteStream && peerConnection) {
      navigate(`/${typeOfCall}?token=${Math.random()}`);
    }
  }, [remoteStream, peerConnection]);

  //1
  if (!joined) {
    return (
      <div className="container d-flex align-items-center justify-content-center min-vh-100">
        <button
          onClick={() => setJoined(true)}
          className="btn btn-primary btn-lg"
        >
          Join
        </button>
      </div>
    );
  }

  //5
  const call = async () => {
    initCall("offer");
  };

  //3
  return (
    <div className="container">
      <div className="row">
        <h1>{userName}</h1>

        <div className="col-6">
          <h2>Make a call</h2>
          <button onClick={call} className="btn btn-success btn-lg hang-up">
            Start Call
          </button>
        </div>

        <div className="col-6">
          <h2>Available Calls</h2>
        </div>
      </div>
    </div>
  );
};

export default Home;
