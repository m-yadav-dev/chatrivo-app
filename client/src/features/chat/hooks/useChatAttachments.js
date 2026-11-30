import { useRef, useState } from "react";

export const useChatAttachments = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedMediaFile, setSelectedMediaFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [messageType, setMessageType] = useState("text");
  const imageInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const audioInputRef = useRef(null);

  const attachmentInputs = {
    image: imageInputRef,
    file: fileInputRef,
    audio: audioInputRef,
  };

  const handleAttachmentSelect = (attachmentType) => {
    setIsDropdownOpen(false);
    attachmentInputs[attachmentType]?.current?.click();
  };

  const handleFilesSelected = (event) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    setSelectedMediaFile(selectedFile);
    if (selectedFile.type.startsWith("image/")) {
      setMessageType("image");
    } else if (selectedFile.type.startsWith("audio/")) {
      setMessageType("audio");
    } else {
      setMessageType("document");
    }

    setPreviewUrl(URL.createObjectURL(selectedFile));
    event.target.value = "";
  };

  const clearAttachmentSelection = () => {
    setSelectedMediaFile(null);
    setPreviewUrl(null);
    setMessageType("text");
  };

  return {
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
  };
};
