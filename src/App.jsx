import { useState } from "react";

function App() {
  const [inputVal, setInputVal] = useState("LUX");

  let outputVal;

  if (inputVal.split(" ").length == 1) {
    outputVal = [...inputVal.toUpperCase()].map((c) => c);
  } else {
    outputVal = inputVal.toUpperCase().split(" ");
  }

  return (
    <>
      <main className="flex justify-center text-negro flex-col items-center h-[70vh]">
        <div className="canvas w-[30rem] h-[30rem] text-[2rem] font-light p-3 flex flex-col justify-center">
          <div className="flex justify-between">
            {outputVal.map((c, i) => (
              <span className={!i ? "font-black":""}>{c}</span>
            ))}
          </div>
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
