import ZoomableImage from "./ZoomableImage";

function App() {
  return <div>
  <ZoomableImage imageURL="https://i.imgur.com/ZIBbN09.jpg" zoomFactor={10}/>
  <ZoomableImage imageURL="https://i.imgur.com/ZIBbN09.jpg" zoomFactor={10}/>
  </div>;
}

export default App