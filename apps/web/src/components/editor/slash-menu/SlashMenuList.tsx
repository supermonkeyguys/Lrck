import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { css } from "styled-system/css";
import type { CommandItemProps } from "./items";

interface SlashMenuListProps {
  items: CommandItemProps[];
  command: (item: CommandItemProps) => void;
}

export const SlashMenuList = forwardRef((props: SlashMenuListProps, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectItem = (index: number) => {
    const item = props.items[index];
    if (item) {
      props.command(item);
    }
  };

  useEffect(() => {
    setSelectedIndex(0);
  }, [props.items]);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === "ArrowUp") {
        setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length);
        return true;
      }

      if (event.key === "ArrowDown") {
        setSelectedIndex((selectedIndex + 1) % props.items.length);
        return true;
      }

      if (event.key === "Enter") {
        selectItem(selectedIndex);
        return true;
      }

      return false;
    },
  }));

  if (props.items.length === 0) {
    return null;
  }

  return (
    <div
      className={css({
        bg: "bg.surface",
        borderRadius: "md",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        border: "1px solid",
        borderColor: "border.default",
        padding: "4px",
        display: "flex",
        flexDirection: "column",
        gap: "2px",
        minWidth: "220px",
        maxHeight: "300px",
        overflowY: "auto",
        zIndex: 100,
      })}
    >
      {props.items.map((item, index) => {
        const Icon = item.icon;
        const isSelected = index === selectedIndex;

        return (
          <button
            key={index}
            className={css({
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 12px",
              width: "100%",
              border: "none",
              borderRadius: "sm",
              bg: isSelected ? "bg.muted" : "transparent",
              color: "text.primary",
              cursor: "pointer",
              transition: "all 0.1s",
              textAlign: "left",
              _hover: {
                bg: "bg.muted",
              },
            })}
            onClick={() => selectItem(index)}
          >
            <div
              className={css({
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "28px",
                height: "28px",
                borderRadius: "sm",
                bg: "bg.canvas",
                color: "text.secondary",
                border: "1px solid",
                borderColor: "border.default",
              })}
            >
              <Icon size={16} />
            </div>
            <div className={css({ display: "flex", flexDirection: "column" })}>
              <span className={css({ fontSize: "14px", fontWeight: 500 })}>{item.title}</span>
              <span className={css({ fontSize: "12px", color: "text.muted" })}>{item.description}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
});

SlashMenuList.displayName = "SlashMenuList";
