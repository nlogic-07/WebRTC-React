import React, { useEffect, useRef, useState } from "react";
import "./VideoPage.css";
import { useNavigate } from "react-router-dom";
import VideoMessageBox from "./VideoMessageBox";
import ActionButtons from "./ActionButtons/ActionButtons";
import socketConnection from "../webrtcUtilities/socketConnection";

const AnswerVideo = ({
  callStatus,
  updateCallStatus,
  localStream,
  remoteStream,
  peerConnection,
  userName,
  offerData,
}) => {
  let localFeedEl = useRef(null);
  let remoteFeedEl = useRef(null);
  const navigate = useNavigate();

  const [videoMessage, setVideoMessage] = useState(
    "Please enable video to start",
  );
  const [answerCreated, setOfferCreated] = useState(false);

  useEffect(() => {
    if (!localStream) {
      navigate("/");
    } else {
      remoteFeedEl.current.srcObject = remoteStream;
      localFeedEl.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    const addOfferAndCreateAnswerAsync = async () => {
      await peerConnection.setRemoteDescription(offerData.offer);
      console.log("Creating answer");

      const answer = await peerConnection.createAnswer();
      await peerConnection.setLocalDescription(answer);

      const copyOfferData = { ...offerData };
      copyOfferData.answer = answer;
      copyOfferData.answererUserName = userName;
      const socket = socketConnection(userName);
      const offererIceCandidates = await socket.emitWithAck(
        "newAnswer",
        copyOfferData,
      );

      offererIceCandidates.forEach((iceC) => {
        peerConnection.addIceCandidate(iceC);
        console.log("Added ice candidate of offerer to answerer");
      });
    };
    if (!answerCreated && callStatus.videoEnabled) {
      addOfferAndCreateAnswerAsync();
    }
  }, [callStatus.videoEnabled, answerCreated]);

  return (
    <div>
      <div>
        <VideoMessageBox message={videoMessage} />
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
        localStream={localStream}
        localFeedEl={localFeedEl}
        remoteFeedEl={remoteFeedEl}
        peerConnection={peerConnection}
        callStatus={callStatus}
        updateCallStatus={updateCallStatus}
      />
    </div>
  );
};

export default AnswerVideo;
