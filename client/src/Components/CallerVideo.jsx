import React, { useEffect, useRef, useState } from "react";
import "./VideoPage.css";
import { useNavigate } from "react-router-dom";
import VideoMessageBox from "./VideoMessageBox";
import ActionButtons from "./ActionButtons/ActionButtons";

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
