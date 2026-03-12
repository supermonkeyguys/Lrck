import { useState, useRef } from "react";
import { css } from "styled-system/css";
import EmojiPicker, { Theme } from "emoji-picker-react";
import type { EmojiClickData } from "emoji-picker-react";
import { Image as ImageIcon, Smile, X } from "lucide-react";
import { uploadImage } from "@/services/upload";

interface PageHeaderProps {
  coverImage?: string | null;
  icon?: string | null;
  onCoverChange: (url: string | null) => void;
  onIconChange: (emoji: string | null) => void;
}

export default function PageHeader({ coverImage, icon, onCoverChange, onIconChange }: PageHeaderProps) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEmojiSelect = (emojiData: EmojiClickData) => {
    onIconChange(emojiData.emoji);
    setShowEmojiPicker(false);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const url = await uploadImage(file);
      const fullUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') + url : 'http://localhost:3000' + url;
      onCoverChange(fullUrl);
    } catch (err) {
      console.error("Cover image upload failed:", err);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className={css({ position: "relative", width: "100%", display: "flex", flexDirection: "column" })}>
      {/* Cover Image Area */}
      {coverImage ? (
        <div
          className={css({
            width: "100%",
            height: "250px",
            position: "relative",
            "&:hover .cover-actions": { opacity: 1 },
          })}
        >
          <img
            src={coverImage}
            alt="Cover"
            className={css({ width: "100%", height: "100%", objectFit: "cover" })}
          />
          <div
            className={`cover-actions ${css({
              position: "absolute",
              bottom: "16px",
              right: "24px",
              display: "flex",
              gap: "8px",
              opacity: 0,
              transition: "opacity 0.2s",
            })}`}
          >
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className={css({
                padding: "6px 12px",
                bg: "black/60",
                color: "white",
                borderRadius: "md",
                fontSize: "13px",
                backdropFilter: "blur(4px)",
                cursor: "pointer",
                border: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                _hover: { bg: "black/80" },
              })}
            >
              <ImageIcon size={14} />
              {uploading ? "上传中..." : "更改封面"}
            </button>
            <button
              onClick={() => onCoverChange(null)}
              className={css({
                padding: "6px 10px",
                bg: "black/60",
                color: "white",
                borderRadius: "md",
                backdropFilter: "blur(4px)",
                cursor: "pointer",
                border: "none",
                display: "flex",
                alignItems: "center",
                _hover: { bg: "danger" },
              })}
              title="移除封面"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      ) : (
        <div className={css({ height: "60px", width: "100%" })} />
      )}

      {/* Control Actions / Icon */}
      <div
        className={css({
          maxWidth: "900px",
          width: "100%",
          margin: "0 auto",
          padding: "0 48px",
          position: "relative",
          marginTop: coverImage ? "-40px" : "0",
          zIndex: 10,
        })}
      >
        {/* The Icon Itself */}
        {icon ? (
          <div className={css({ position: "relative", display: "inline-block" })}>
            <div
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className={css({
                fontSize: "78px",
                lineHeight: "1",
                cursor: "pointer",
                userSelect: "none",
                display: "inline-flex",
                padding: "4px",
                borderRadius: "md",
                bg: coverImage ? "bg.canvas" : "transparent",
                boxShadow: coverImage ? "md" : "none",
                _hover: { bg: coverImage ? "bg.surface" : "bg.muted" },
                transition: "background 0.2s",
              })}
            >
              {icon}
            </div>
          </div>
        ) : (
          <div
            className={css({
              display: "flex",
              gap: "16px",
              opacity: 0,
              transition: "opacity 0.2s",
              position: "absolute",
              top: "-20px",
              ".lcrk-editor-container:hover &": { opacity: 1 },
            })}
          >
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className={css({
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "4px 8px",
                borderRadius: "md",
                color: "text.muted",
                fontSize: "14px",
                bg: "transparent",
                border: "none",
                cursor: "pointer",
                _hover: { bg: "bg.muted", color: "text.primary" },
              })}
            >
              <Smile size={16} /> 添加图标
            </button>
            {!coverImage && (
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className={css({
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "4px 8px",
                  borderRadius: "md",
                  color: "text.muted",
                  fontSize: "14px",
                  bg: "transparent",
                  border: "none",
                  cursor: "pointer",
                  _hover: { bg: "bg.muted", color: "text.primary" },
                })}
              >
                <ImageIcon size={16} /> {uploading ? "上传中..." : "添加封面"}
              </button>
            )}
          </div>
        )}

        {/* Emoji Picker Popover */}
        {showEmojiPicker && (
          <div
            className={css({
              position: "absolute",
              top: icon ? "90px" : "10px",
              left: "48px",
              zIndex: 50,
              boxShadow: "xl",
              borderRadius: "lg",
            })}
          >
            <div
              onClick={() => setShowEmojiPicker(false)}
              className={css({ position: "fixed", inset: 0, zIndex: -1 })}
            />
            <EmojiPicker onEmojiClick={handleEmojiSelect} theme={Theme.AUTO} />
          </div>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        style={{ display: "none" }}
      />
    </div>
  );
}
