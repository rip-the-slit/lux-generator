import { SpacedText } from "./utilities";

export default function RowsMode({ text }) {
  const positions = ["60%", "63%", "44%", "29%", "30%"];

  return positions.map((pos) => <SpacedText text={text} position={pos} />);
}
