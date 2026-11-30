import { Mic, Send, StopCircle } from "lucide-react";

const MessageActionButton = ({
  isTyping,
  isRecording,
  isMessageSending,
  onStartRecording,
  onStopRecording,
}) => {
  const Icon = isTyping ? Send : isRecording ? StopCircle : Mic;

  return (
    <button
      type={isRecording ? "button" : "submit"}
      className={`shrink-0 cursor-pointer flex items-center justify-center rounded-full p-1.5 transition-all duration-200 active:scale-90 sm:p-2 md:p-2.5 lg:p-3 ${
        isTyping
          ? "text-blue-500 hover:bg-blue-50 hover:text-blue-600"
          : isRecording
            ? "text-red-500 hover:bg-red-100 hover:text-red-600 bg-red-50"
            : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700"
      }`}
      title={
        isTyping
          ? "Send message"
          : isRecording
            ? "Stop recording"
            : "Record audio"
      }
      onClick={isRecording ? onStopRecording : onStartRecording}
      disabled={isMessageSending}
    >
      <Icon
        size={18}
        strokeWidth={2}
        className="sm:w-5 sm:h-5 md:w-5.5 md:h-5.5 lg:w-6 lg:h-6"
      />
    </button>
  );
};

export default MessageActionButton;
