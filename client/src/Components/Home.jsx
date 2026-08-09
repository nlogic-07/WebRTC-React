import React, { useEffect, useState } from "react";
import socketConnection from "../webrtcUtilities/socketConnection";
import prepForCall from "../webrtcUtilities/prepForCall";
import createPeerConnection from "../webrtcUtilities/createPeerConn";
import clientSocketListener from "../webrtcUtilities/clientSocketListener";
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
      //6
      const setCalls = (data) => {
        console.log(data);
        setAvailableCalls(data);
      };
      const socket = socketConnection(userName);
      socket.on("availableOffers", setCalls);
      socket.on("newOfferAwaiting", setCalls);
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

  //Last
  useEffect(() => {
    if (typeOfCall && peerConnection) {
      const socket = socketConnection(userName);
      clientSocketListener(
        socket,
        typeOfCall,
        callStatus,
        updateCallStatus,
        peerConnection,
      );
    }
  }, [typeOfCall, peerConnection]);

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

  const answer = (callData) => {
    initCall("answer");
    setOfferData(callData);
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
          {availableCalls.map((callData, i) => (
            <div className="col mb-2" key={i}>
              <button
                className="btn btn-lg btn-warning hang-up"
                onClick={() => {
                  answer(callData);
                }}
              >
                Answer call from {callData.offererUserName}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
