import { useEffect, useState, useRef } from "react";

export default function ChangingText({ texts = ["LUX Generator"] }) {
  const [currentId, setCurrentId] = useState(0);
  const span = useRef(null);

  useEffect(() => {
    const width = span.current.getBoundingClientRect().width + "px"
    span.current.style.setProperty("--text-width", width);

    const timeout = setTimeout(
      () => setCurrentId((prev) => (prev == texts.length - 1 ? 0 : prev + 1)),
      10000
    );
    return () => clearTimeout(timeout);
  });

  return (
      <span ref={span} className="relative" key={texts[currentId]} id="changing-text">
        {texts[currentId]}
        <div id="light-ray" className="absolute w-5 h-5"></div>
      </span>
  );
}
