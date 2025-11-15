import { useState } from "react";

function SpacedText({ text, position }) {
  return (
    <div
      style={position ? { position: "absolute", top: position } : {}}
      className="flex justify-between w-full"
    >
      {text.map((c, i) => (
        <span className={!i ? "font-black" : ""}>{c}</span>
      ))}
    </div>
  );
}

function App() {
  const [inputVal, setInputVal] = useState("LUX");
  const [textMode, setTextMode] = useState(true);

  let outputVal;

  if (inputVal.split(" ").length == 1) {
    outputVal = [...inputVal.toUpperCase()].map((c) => c);
  } else {
    outputVal = inputVal.toUpperCase().split(" ");
  }

  return (
    <>
      <main className="flex justify-center text-negro flex-col items-center h-[70vh]">
        <div onClick={() => setTextMode(prev => !prev)} className="canvas relative w-[30rem] h-[30rem] text-[2rem] font-light flex flex-col justify-center">
          
          {textMode ? (
            <>
              <SpacedText text={outputVal} position={"60%"}></SpacedText>
              <SpacedText text={outputVal} position={"63%"}></SpacedText>
              <SpacedText text={outputVal} position={"44%"}></SpacedText>
              <SpacedText text={outputVal} position={"29%"}></SpacedText>
              <SpacedText text={outputVal} position={"30%"}></SpacedText>

            </>
          ) : (
            <SpacedText text={outputVal}></SpacedText>
          )}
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
