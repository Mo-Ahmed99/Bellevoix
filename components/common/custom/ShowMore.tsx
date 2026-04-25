import React, { useEffect, useState } from "react";

export default function ShowMore({ text, className, moreText, lessText }: { text: string; className: string; moreText: string; lessText: string }) {
  const [renderedText, setRenderedText] = useState("");
  const [clipped, setClipped] = useState(false);
  const isLong = text.length > 100 ? true : false;

  useEffect(() => {
    if (isLong) {
      setRenderedText(text.slice(0, 100));
      setClipped(true);
    } else {
      setRenderedText(text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text.length]);

  return (
    <span className={className}>
      {renderedText}
      {isLong && <>...</>}
      {isLong && (
        <span
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            if (clipped) {
              setRenderedText(text);
              setClipped(false);
            } else {
              setRenderedText(text.slice(0, 100));
              setClipped(true);
            }
          }}
          className="text-primary cursor-pointer mx-1"
        >
          {clipped ? <span className="text-nowrap">{moreText}</span> : <span className="text-nowrap">{lessText}</span>}
        </span>
      )}
    </span>
  );
}
