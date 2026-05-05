import { Droplets, Activity, AlertTriangle } from "lucide-react";

export default function Header({ state }) {
  return (
    <header className="h-16 bg-[#0D2B4E] border-b border-[#1A5F8A] flex items-center justify-between px-6 z-10 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="bg-blue-500 p-2 rounded-lg">
          <Droplets className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">AguaViva</h1>
          <p className="text-xs text-blue-300">Simula hoy, protege el futuro</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end">
          <span className="text-xs text-gray-400 uppercase tracking-wider">
            Estado del Sistema
          </span>
          {state === "normal" && (
            <span className="text-green-400 flex items-center gap-2">
              <Activity className="w-4 h-4" /> Operativo
            </span>
          )}
          {state === "running" && (
            <span className="text-blue-400 flex items-center gap-2">
              <Activity className="w-4 h-4 animate-pulse" /> Simulando
            </span>
          )}
          {state === "critical" && (
            <span className="text-red-500 flex items-center gap-2 font-bold">
              <AlertTriangle className="w-4 h-4 animate-bounce" /> Alerta
              Crítica
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 border-l border-[#1A5F8A] pl-6">
          <div className="text-center">
            <p className="text-2xl font-bold">142</p>
            <p className="text-[10px] text-gray-400 uppercase">
              Sensores Activos
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">
              {state === "critical" ? "12" : state === "running" ? "3" : "0"}
            </p>
            <p className="text-[10px] text-gray-400 uppercase">
              Zonas Críticas
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
