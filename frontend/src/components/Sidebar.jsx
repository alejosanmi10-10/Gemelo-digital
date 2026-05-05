import {
  Play,
  Pause,
  RotateCcw,
  CloudRain,
  CloudLightning,
  CloudDrizzle,
} from "lucide-react";

export default function Sidebar({
  rainIntensity,
  setRainIntensity,
  isPlaying,
  setIsPlaying,
  time,
  setTime,
}) {
  return (
    <aside className="w-80 bg-[#0D2B4E] border-r border-[#1A5F8A] p-6 flex flex-col gap-6 z-10 shadow-lg">
      <div>
        <h2 className="text-sm font-semibold uppercase text-gray-400 mb-4 tracking-wider">
          Control de Escenario
        </h2>

        <div className="space-y-3">
          <label className="text-sm text-gray-300">Intensidad de Lluvia</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setRainIntensity("low")}
              className={`p-3 rounded-lg flex flex-col items-center justify-center gap-2 border transition-all ${rainIntensity === "low" ? "bg-blue-900 border-blue-400" : "bg-[#071628] border-[#1A5F8A] hover:border-blue-500"}`}
            >
              <CloudDrizzle className="w-5 h-5 text-blue-300" />
              <span className="text-xs">Leve</span>
            </button>
            <button
              onClick={() => setRainIntensity("medium")}
              className={`p-3 rounded-lg flex flex-col items-center justify-center gap-2 border transition-all ${rainIntensity === "medium" ? "bg-blue-800 border-blue-400" : "bg-[#071628] border-[#1A5F8A] hover:border-blue-500"}`}
            >
              <CloudRain className="w-5 h-5 text-blue-400" />
              <span className="text-xs">Media</span>
            </button>
            <button
              onClick={() => setRainIntensity("extreme")}
              className={`p-3 rounded-lg flex flex-col items-center justify-center gap-2 border transition-all ${rainIntensity === "extreme" ? "bg-orange-900 border-orange-500" : "bg-[#071628] border-[#1A5F8A] hover:border-orange-500"}`}
            >
              <CloudLightning className="w-5 h-5 text-orange-400" />
              <span className="text-xs">Extrema</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-[#1A5F8A] pt-6 mt-2">
        <h2 className="text-sm font-semibold uppercase text-gray-400 mb-4 tracking-wider">
          Simulación
        </h2>

        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex-1 py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${isPlaying ? "bg-orange-600 hover:bg-orange-500 text-white" : "bg-blue-600 hover:bg-blue-500 text-white"}`}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
            {isPlaying ? "Pausar" : "Iniciar"}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="p-3 bg-[#071628] border border-[#1A5F8A] rounded-lg hover:bg-gray-800 transition-all text-gray-300 hover:text-white"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-400">
            <span>Progreso (0h)</span>
            <span>{Math.floor(time * 0.24)}h</span>
            <span>24h</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={time}
            onChange={(e) => setTime(Number(e.target.value))}
            className="w-full accent-blue-500 h-2 bg-[#071628] rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>
    </aside>
  );
}
