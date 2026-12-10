import { useState, useEffect, useRef } from "react";
import ChatHeader from "../ChatHeader/ChatHeader";
import ConversationMessages from "../ConversationMessages/ConversationMessages";
import MessageInput from "../MessageInput/MessageInput";
import { useChatStore } from "@/store/useChatStore";
import { useAuthStore } from "@/store/useAuthStore";
import MediaPreview from "../MessageInput/MediaPreview";
import { useChatAttachments } from "../../hooks/useChatAttachments";
import { AttachmentInputs, AttachmentMenu } from "./ChatAttachments";

const ChatContainer = () => {
  const setupMessageListener = useChatStore((state) => state.setupMessageListener);
  const socket = useAuthStore((state) => state.socket);

  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const {
    isDropdownOpen,
    setIsDropdownOpen,
    selectedMediaFile,
    previewUrl,
    messageType,
    imageInputRef,
    fileInputRef,
    audioInputRef,
    handleAttachmentSelect,
    handleFilesSelected,
    clearAttachmentSelection,
  } = useChatAttachments();

  useEffect(() => {
    if (socket) return setupMessageListener();
  }, [setupMessageListener, socket]);

  useEffect(() => {
    setIsTyping(message.trim().length > 0);
  }, [message]);

  return (
    <section className="relative flex h-full min-h-0 w-full flex-col overflow-hidden border-l-0 bg-[linear-gradient(180deg,#fafafa_0%,#f5f5f5_100%)] md:border-l md:border-zinc-200/70">
      <AttachmentInputs
        imageInputRef={imageInputRef}
        fileInputRef={fileInputRef}
        audioInputRef={audioInputRef}
        onFilesSelected={handleFilesSelected}
      />

      <ChatHeader />
      <div className="min-h-0 flex-1 overflow-hidden">
        {selectedMediaFile ? (
          <MediaPreview
            clearAttachmentSelection={clearAttachmentSelection}
            message={message}
            setMessage={setMessage}
            selectedMediaFile={selectedMediaFile}
            previewUrl={previewUrl}
            messageType={messageType}
          />
        ) : (
          <ConversationMessages />
        )}
      </div>

      <div className="sticky bottom-0 z-20 mt-auto flex w-full flex-col items-center justify-center border-t border-zinc-200/70 bg-white/90 px-3 py-3 backdrop-blur-sm sm:px-4 sm:py-4">
        {isDropdownOpen && (
          <AttachmentMenu onSelect={handleAttachmentSelect} />
        )}

        {!selectedMediaFile && (
          <div className="mx-auto w-full max-w-275">
            <MessageInput
              message={message}
              setMessage={setMessage}
              isTyping={isTyping}
              isRecording={isRecording}
              setIsRecording={setIsRecording}
              mediaRecorderRef={mediaRecorderRef}
              audioChunksRef={audioChunksRef}
              setIsDropdownOpen={setIsDropdownOpen}
              selectedMediaFile={selectedMediaFile}
              messageType={messageType}
              clearAttachmentSelection={clearAttachmentSelection}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default ChatContainer;
