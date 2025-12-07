import html2canvas from "html2canvas";
import feather from "./assets/feather-icon.png";

async function saveImage() {
  try {
    const handle = await showSaveFilePicker({
      suggestedName: "lux_generator_output.jpg",
      types: [
        {
          description: "JPEG image",
          accept: { "image/jpeg": [".jpg", ".jpeg"] },
        },
      ],
    });

    const stream = await handle.createWritable();

    const imageBlob = await getCanvasImage();

    if (imageBlob) await stream.write(imageBlob);

    await stream.close();
  } catch (error) {
    console.log(error);
  }
}

async function getCanvasImage() {
  const canvasDiv = document.querySelector(".canvas");
  const bgColor = document.querySelector("html").style.backgroundColor;
  const canvas = await html2canvas(canvasDiv, { backgroundColor: bgColor });

  const blob = await new Promise((resolve) => {
    canvas.toBlob((data) => resolve(data), "image/jpeg", 1);
  });

  return blob;
}

export default function SaveButton() {
  return (
    <button
      style={{
        background: `url(${feather}), radial-gradient(rgba(0, 0, 0, 0.2), transparent 80%)`,
        backgroundSize: "100% 100%, 100% 100%",
      }}
      onClick={saveImage}
      className="absolute hover:scale-110 right-[-3rem] text-transparent w-10 h-8"
      title="Save image"
    >
      Save
    </button>
  );
}
