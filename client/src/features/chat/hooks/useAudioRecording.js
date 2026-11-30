import { toast } from "sonner";

export const useAudioRecording = ({
  isRecording,
  setIsRecording,
  mediaRecorderRef,
  audioChunksRef,
  selectedUser,
  transcribeAudioMessage,
}) => {
  const handleStartRecording = async () => {
    try {
      console.log("Requesting microphone access...");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      console.log("Recording started...");
    } catch (error) {
      toast.error(
        "Microphone access denied. Please allow access to record audio.",
      );
      console.error("Error accessing microphone:", error);
    }
  };

  const handleStopRecording = async () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        console.log("Recording stopped, audio blob created:", audioBlob);

        mediaRecorderRef.current.stream
          .getTracks()
          .forEach((track) => track.stop());

        if (selectedUser?._id) {
          transcribeAudioMessage(audioBlob, selectedUser._id);
        } else {
          toast.error(
            "No user selected. Please select a user to send the audio message.",
          );
          console.error(
            "No selected user found. Cannot transcribe audio message.",
          );
        }
      };
    }
  };

  return { handleStartRecording, handleStopRecording };
};
