import { SpacedText } from "./utilities";

export default function CrossMode({ text }) {
  const textX = text.concat(text);
  const textY = text.slice(0, 2);
  const positions = {
    x: ["60%", "63%", "44%", "29%", "30%"],
    y: ["60%", "63%", "44%", "29%", "20%", "10%", "80%"],
  };

  return (
    <>
      <div className="relative top-14 h-[15rem]">
        {positions.x.map((pos) => (
          <SpacedText text={textX} position={pos} />
        ))}
      </div>
      <div className="relative left-[40%] h-full w-[4rem]">
        {positions.y.map((pos) => (
          <SpacedText text={textY} position={pos} />
        ))}
      </div>
    </>
  );
}
