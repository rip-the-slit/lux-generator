import { SpacedText } from "./utilities";

export default function CrossMode({ text }) {
  const textX = text.concat(text);
  const textY = text.slice(0, 2);
  const positions = {
    x: ["60%", "63%", "44%", "29%", "30%"],
    y: [
      "2.69488%",
      "14.077%",
      "20.8825%",
      "45.0527%",
      "51.0135%",
      "63.1993%",
      "73.7338%",
      "80.4827%",
      "5.31048%",
      "13.5159%",
      "51.7937%",
      "65.5505%",
      "70.9332%",
      "86.6457%",
      "7.05566%",
      "11.299%",
      "19.962%",
      "47.3334%",
      "57.8256%",
      "61.413%",
    ],
  };

  return (
    <>
      <div key={"cross-x"} className="absolute top-[4rem] h-[12rem] w-full overflow-hidden">
        {positions.x.map((pos) => (
          <SpacedText key={"x" + pos} text={textX} position={pos} />
        ))}
      </div>
      <div key={"cross-y"} className="absolute h-full w-[8rem] overflow-hidden">
        {positions.y.map((pos) => (
          <SpacedText key={"y" + pos} text={textY} position={pos} />
        ))}
      </div>
    </>
  );
}
