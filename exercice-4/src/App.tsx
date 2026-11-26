import "./App.css";
import Diapo from "./components/Diapo";
import type { DiapoImage } from "./interfaces/DiapoImage.interface";

const images: DiapoImage[] = [
  {
    src: "img1.webp",
    title: "Chiang Mai",
  },
  {
    src: "img2.jpg",
    title: "",
  },
  {
    src: "img3.jpg",
    title: "Sugar Palm",
  },
];

function App() {
  return (
    <>
      <Diapo images={images} />
    </>
  );
}

export default App;
