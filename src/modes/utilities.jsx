function SpacedText({ text, position }) {
  return (
    <div
      style={position ? {top: position } : {}}
      className="flex justify-between w-full absolute"
    >
      {text.map((c, i) => (
        c.length ? <span key={"char-" + i} className={!i ? "font-black" : ""}>{c}</span> : undefined
      ))}
    </div>
  );
}

export {SpacedText}