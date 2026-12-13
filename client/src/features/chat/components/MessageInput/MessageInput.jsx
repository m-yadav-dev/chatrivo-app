import { useChatUIStore } from "@/store/useChatUIStore";
import { useChatStore } from "@/store/useChatStore";
import { Paperclip } from "lucide-react";
import WaveformChatInput from "./WaveformChatInput";
import MessageActionButton from "./MessageActionButton";
import { useAudioRecording } from "../../hooks/useAudioRecording";

const MessageInput = ({
  message,
  setMessage,
  isTyping,
  setIsDropdownOpen,
  selectedMediaFile,
  messageType,
  clearAttachmentSelection,
  isRecording,
  setIsRecording,
  mediaRecorderRef,
  audioChunksRef,
}) => {
  const {
    sendMessage,
    isMessageSending,
    isAudioTranscribing,
    transcribeAudioMessage,
  } = useChatStore();
  const { selectedUser } = useChatUIStore();

  const handleSendMessage = async (event) => {
    event.preventDefault();

    if (!message.trim() && !selectedMediaFile) {
      return;
    }

    await sendMessage({
      text: message,
      media: selectedMediaFile,
      messageType: messageType,
    });

    setMessage("");
    clearAttachmentSelection();
  };

  const handleKeyDown = (event) => {
    console.log("Key pressed:", event.key);

    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !isRecording &&
      !isAudioTranscribing &&
      !isMessageSending
    ) {
      handleSendMessage(event);
    }

    if (event.key === "Shift" && event.key === "Enter") {
      // Allow line breaks in the message input
      return;
    }
  };

  const { handleStartRecording, handleStopRecording } = useAudioRecording({
    isRecording,
    setIsRecording,
    mediaRecorderRef,
    audioChunksRef,
    selectedUser,
    transcribeAudioMessage,
  });

  return (
    <div className="w-full flex flex-col gap-3">
      {isAudioTranscribing && (
        <WaveformChatInput
          label="✨ Transcribing audio..."
          tone="transcribing"
        />
      )}

      {/* Recording Indicator */}
      {isRecording && <WaveformChatInput label="Recording audio..." tone="recording" />}

      {/* Message Input Container */}
      <div
        className={`w-full rounded-full border shadow-sm transition-all duration-200 flex items-center px-3 py-2 gap-2 sm:px-4 sm:py-2.5 sm:gap-3 md:px-5 md:py-3 md:gap-4 lg:px-6 ${
          isRecording
            ? "border-red-300 bg-red-50/30 focus-within:border-red-400 focus-within:ring-1 focus-within:ring-red-400/40"
            : "border-zinc-200/70 bg-white focus-within:border-zinc-300 focus-within:ring-1 focus-within:ring-zinc-400/40"
        }`}
      >
        {/* Attach Icon - Left */}
        <form
          action=""
          className="flex items-center w-full"
          onSubmit={handleSendMessage}
        >
          <button
            type="button"
            className={`shrink-0 cursor-pointer flex items-center justify-center rounded-full p-1.5 transition-all duration-200 active:scale-90 sm:p-2 md:p-2.5 lg:p-3 ${
              isRecording
                ? "text-zinc-400 cursor-not-allowed"
                : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700"
            }`}
            title="Attach file"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            disabled={isRecording}
          >
            <Paperclip
              size={18}
              strokeWidth={2}
              className="sm:w-5 sm:h-5 md:w-5.5 md:h-5.5 lg:w-6 lg:h-6"
            />
          </button>

          {/* keyboard event listener for enter key to send message */}
          <textarea
            placeholder={
              isRecording
                ? "Recording... Click stop to finish"
                : "Type a message..."
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isRecording}
            className={`flex-1 resize-none text-xs leading-relaxed placeholder:text-zinc-400 outline-none max-h-24 sm:text-sm md:text-base md:leading-relaxed transition-all duration-200 ${
              isRecording
                ? "bg-red-50/30 text-zinc-500 cursor-not-allowed"
                : "bg-transparent text-zinc-900"
            }`}
          />

          {/* Mic or Send Icon - Right */}
          <MessageActionButton
            isTyping={isTyping}
            isRecording={isRecording}
            isMessageSending={isMessageSending}
            onStartRecording={handleStartRecording}
            onStopRecording={handleStopRecording}
          />
        </form>
      </div>
    </div>
  );
};

export default MessageInput;
