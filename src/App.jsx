import { useState } from "react";
import { SpacedText } from "./modes/utilities";
import RowsMode from "./modes/RowsMode";
import CrossMode from "./modes/CrossMode";

function App() {
  const [inputVal, setInputVal] = useState("lux");
  const [textMode, setTextMode] = useState(0);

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

  return (
    <>
      <main className="flex justify-center text-negro flex-col items-center min-h-[70vh]">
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
        />
      </main>
      <footer className="text-center text-negro">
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
