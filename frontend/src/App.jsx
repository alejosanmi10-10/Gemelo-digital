import { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import AnalyticsPanel from "./components/AnalyticsPanel";
import MapView from "./components/MapView";

export default function App() {
  const [rainIntensity, setRainIntensity] = useState("low"); // low, medium, extreme
  const [time, setTime] = useState(0); // 0 to 100
  const [isPlaying, setIsPlaying] = useState(false);

  let simulationState = "normal";
  if (time > 60 && rainIntensity === "extreme") {
    simulationState = "critical";
  } else if (time > 0 || isPlaying) {
    simulationState = "running";
  }

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setTime((t) => {
          if (t >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return t + 1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);



  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#071628] text-white">
      <Header state={simulationState} />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar
          rainIntensity={rainIntensity}
          setRainIntensity={setRainIntensity}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          time={time}
          setTime={setTime}
        />
        <main className="flex-1 relative">
          <MapView
            simulationState={simulationState}
            time={time}
            rainIntensity={rainIntensity}
          />
        </main>
        <AnalyticsPanel
          simulationState={simulationState}
          time={time}
          rainIntensity={rainIntensity}
        />
      </div>
    </div>
  );
}
