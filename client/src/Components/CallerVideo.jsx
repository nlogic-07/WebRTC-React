import React, { useEffect, useRef, useState } from "react";
import "./VideoPage.css";
import { useNavigate } from "react-router-dom";
import VideoMessageBox from "./VideoMessageBox";
import ActionButtons from "./ActionButtons/ActionButtons";
import socketConnection from "../webrtcUtilities/socketConnection";

const CallerVideo = ({
  callStatus,
  updateCallStatus,
  localStream,
  remoteStream,
  peerConnection,
  userName,
}) => {
  let localFeedEl = useRef(null);
  let remoteFeedEl = useRef(null);
  const navigate = useNavigate();

  const [videoMessage, setVideoMessage] = useState(
    "Please enable video to start",
  );
  const [offerCreated, setOfferCreated] = useState(false);

  useEffect(() => {
    if (!localStream) {
      navigate("/");
    } else {
      remoteFeedEl.current.srcObject = remoteStream;
      localFeedEl.current.srcObject = localStream;
    }
  }, []);

  useEffect(() => {
    const createOffer = async () => {
      const offer = await peerConnection.createOffer();
      await peerConnection.setLocalDescription(offer);

      const socket = socketConnection(userName);
      socket.emit("newOffer", offer);

      setOfferCreated(true);
      setVideoMessage("Awaiting answer!!");
    };
    if (!offerCreated && callStatus.videoEnabled) {
      createOffer();
    }
  }, [callStatus.videoEnabled, offerCreated]);

  useEffect(() => {
    const addAnswerAsync = async () => {
      await peerConnection.setRemoteDescription(callStatus.answer);
      console.log("Answer added!!");
    };
    if (callStatus.answer) {
      addAnswerAsync();
    }
  }, [callStatus]);

  return (
    <div>
      <div className="videos">
        <VideoMessageBox message={videoMessage}></VideoMessageBox>
        <video
          id="local-feed"
          ref={localFeedEl}
          autoPlay
          controls
          playsInline
        ></video>
        <video
          id="remote-feed"
          ref={remoteFeedEl}
          autoPlay
          controls
          playsInline
        ></video>
      </div>

      <ActionButtons
        localFeedEl={localFeedEl}
        remoteFeedEl={remoteFeedEl}
        callStatus={callStatus}
        localStream={localStream}
        updateCallStatus={updateCallStatus}
        peerConnection={peerConnection}
      />
    </div>
  );
};

export default CallerVideo;
