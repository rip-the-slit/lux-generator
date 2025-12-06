import { SpacedText } from "./utilities";

export default function CrossMode({ text }) {
  const textX = text.concat(text);
  const textY = text.slice(0, 2);

  return (
    <>
      <div className="relative top-14 h-[15rem]">
        <SpacedText text={textX} position={"60%"}></SpacedText>
        <SpacedText text={textX} position={"63%"}></SpacedText>
        <SpacedText text={textX} position={"44%"}></SpacedText>
        <SpacedText text={textX} position={"29%"}></SpacedText>
        <SpacedText text={textX} position={"30%"}></SpacedText>
      </div>
      <div className="relative left-[40%] h-full w-[4rem]">
        <SpacedText text={textY} position={"60%"}></SpacedText>
        <SpacedText text={textY} position={"63%"}></SpacedText>
        <SpacedText text={textY} position={"44%"}></SpacedText>
        <SpacedText text={textY} position={"29%"}></SpacedText>
        <SpacedText text={textY} position={"20%"}></SpacedText>
        <SpacedText text={textY} position={"10%"}></SpacedText>
        <SpacedText text={textY} position={"80%"}></SpacedText>
      </div>
    </>
  );
}
