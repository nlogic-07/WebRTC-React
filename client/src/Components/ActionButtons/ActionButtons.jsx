import React from "react";
import VideoButton from "./VideoButton";

const ActionButtons = ({
  localStream,
  localFeedEl,
  remoteFeedEl,
  peerConnection,
  callStatus,
  updateCallStatus,
}) => {
  return (
    <div>
      <VideoButton
        localStream={localStream}
        peerConnection={peerConnection}
        callStatus={callStatus}
        updateCallStatus={updateCallStatus}
      />
    </div>
  );
};

export default ActionButtons;
