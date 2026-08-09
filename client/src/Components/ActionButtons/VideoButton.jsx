import React from "react";

const VideoButton = ({
  localStream,
  localFeedEl,
  peerConnection,
  callStatus,
  updateCallStatus,
}) => {
  const startStopVideo = () => {
    const copyCallStatus = { ...callStatus };

    if (callStatus.videoEnabled) {
      //video is enabled , so disable it

      copyCallStatus.videoEnabled = false;
      updateCallStatus(copyCallStatus);

      const tracks = localStream.getVideoTracks();
      tracks.forEach((track) => {
        track.enabled = false;
      });
    } else if (callStatus.videoEnabled === false) {
      //video is disables so enable it

      copyCallStatus.videoEnabled = true;
      updateCallStatus(copyCallStatus);
      const tracks = localStream.getVideoTracks();
      tracks.forEach((track) => {
        track.enabled = true;
      });
    } else if (callStatus.videoEnabled === null) {
      //video is null
      console.log("Init video!");
      copyCallStatus.videoEnabled = true;
      updateCallStatus(copyCallStatus);
      console.log(localStream);
      localStream.getTracks().forEach((track) => {
        peerConnection.addTrack(track, localStream);
      });
    }
  };
  return (
    <div className="button-wrapper video-button d-inline-block">
      <i className="fa fa-caret-up choose-video"></i>
      <div className="button camera" onClick={startStopVideo}>
        <i className="fa fa-video"></i>
        <div className="btn-text">
          {callStatus.videoEnabled === "true" ? "Stop" : "Start"} Video
        </div>
      </div>
    </div>
  );
};

export default VideoButton;
