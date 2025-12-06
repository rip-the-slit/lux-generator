import { useState } from "react";
import { SpacedText } from "./modes/utilities";
import RowsMode from "./modes/RowsMode";
import CrossMode from "./modes/CrossMode";
import BgSelector from "./BgSelector";

const backgrounds = [
  { name: "blue", color: "#8194a5", textColor: "#231f20" },
  { name: "white", color: "white", textColor: "#231f20" },
  { name: "brown", color: "#231f20", textColor: "white" },
];

function App() {
  const [inputVal, setInputVal] = useState("lux");
  const [textMode, setTextMode] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);

  let outputVal;

  if (inputVal.split(" ").length == 1) {
    if (textMode) {
      outputVal = (inputVal.toUpperCase() + " ").repeat(4).split(" ");
    } else {
      outputVal = [...inputVal.toUpperCase()].map((c) => c);
    }
  } else {
    outputVal = inputVal.toUpperCase().split(" ");
  }

  const rootNode = document.querySelector("html");
  rootNode.style.backgroundColor = backgrounds[bgIndex].color;
  rootNode.style.color = backgrounds[bgIndex].textColor;

  return (
    <>
      <BgSelector
        options={backgrounds}
        selected={bgIndex}
        select={setBgIndex}
      />

      <main className="flex justify-center flex-col items-center min-h-[70vh]">
        <div
          onClick={() => setTextMode((prev) => (prev == 2 ? 0 : prev + 1))}
          className="canvas relative scale-[0.6] md:scale-100 min-w-[30rem] min-h-[30rem] text-[2rem] p-2 font-light cursor-pointer select-none flex flex-col justify-center items-center overflow-hidden"
        >
          {(() => {
            switch (textMode) {
              case 0:
                return <SpacedText text={outputVal}></SpacedText>;
              case 1:
                return <RowsMode text={outputVal}></RowsMode>;
              case 2:
                return <CrossMode text={outputVal}></CrossMode>;
            }
          })()}
        </div>
        <input
          id="input"
          onChange={(e) => setInputVal(e.target.value)}
          value={inputVal}
          type="text"
          style={{ color: "#231f20" }}
        />
      </main>
      <footer className="text-center">
        <p>LUX Generator</p>
        <p>
          <a className="underline" href="https://github.com/rip-the-slit">
            Other things
          </a>
        </p>
      </footer>
    </>
  );
}

export default App;
