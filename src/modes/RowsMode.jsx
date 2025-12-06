import { SpacedText } from "./utilities";

export default function RowsMode({ text }) {
  return (
    <>
      <SpacedText text={text} position={"60%"}></SpacedText>
      <SpacedText text={text} position={"63%"}></SpacedText>
      <SpacedText text={text} position={"44%"}></SpacedText>
      <SpacedText text={text} position={"29%"}></SpacedText>
      <SpacedText text={text} position={"30%"}></SpacedText>
    </>
  );
}
