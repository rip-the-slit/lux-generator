function SpacedText({ text, position }) {
  return (
    <div
      style={position ? { position: "absolute", top: position } : {}}
      className="flex justify-between w-full"
    >
      {text.map((c, i) => (
        c.length ? <span className={!i ? "font-black" : ""}>{c}</span> : undefined
      ))}
    </div>
  );
}

export {SpacedText}