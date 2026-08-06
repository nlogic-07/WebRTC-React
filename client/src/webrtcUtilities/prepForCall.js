const prepForCall = (callStatus, updateCallStatus, setLocalStream) => {
  return new Promise(async (resolve, reject) => {
    const constraints = {
      video: true,
      audio: false,
    };

    try {
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      const copyCallStatus = { ...callStatus };
      copyCallStatus.haveMedia = true;
      copyCallStatus.videoEnabled = null;
      copyCallStatus.audioEnabled = false;
      updateCallStatus(copyCallStatus);

      setLocalStream(stream);
      resolve();
    } catch (err) {
      console.log(err);
      reject(err);
    }
  });
};

export default prepForCall;
