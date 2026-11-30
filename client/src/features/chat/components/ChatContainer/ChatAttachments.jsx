import ChatInputMessageDropdown from "../MessageInput/ChatInputMessageDropdown";

const attachmentOptions = [
  { id: 1, type: "image", label: "Attach Image" },
  { id: 2, type: "file", label: "Attach File" },
  { id: 3, type: "audio", label: "Share Audio" },
];

export const AttachmentInputs = ({
  imageInputRef,
  fileInputRef,
  audioInputRef,
  onFilesSelected,
}) => (
  <>
    <input
      onChange={onFilesSelected}
      ref={imageInputRef}
      type="file"
      accept="image/*"
      className="hidden"
    />
    <input
      onChange={onFilesSelected}
      ref={fileInputRef}
      type="file"
      accept=".pdf,.doc,.docx,.txt,.rtf,application/pdf"
      className="hidden"
    />
    <input
      ref={audioInputRef}
      onChange={onFilesSelected}
      type="file"
      accept="audio/*"
      className="hidden"
    />
  </>
);

export const AttachmentMenu = ({ onSelect }) => (
  <ul className="absolute bottom-20.5 left-4 z-20 w-48 space-y-1 rounded-xl border border-zinc-200/80 bg-white p-2 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.55)]">
    {attachmentOptions.map((option) => (
      <ChatInputMessageDropdown
        key={option.id}
        label={option.label}
        onSelect={() => onSelect(option.type)}
      />
    ))}
  </ul>
);
