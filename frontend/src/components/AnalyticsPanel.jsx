import { AlertTriangle, Download } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AnalyticsPanel({
  simulationState,
  time,
  rainIntensity,
}) {
  const getRiskLevel = () => {
    if (simulationState === "critical")
      return {
        text: "ALTO",
        color: "text-red-500",
        bg: "bg-red-500/20",
        border: "border-red-500",
      };
    if (simulationState === "running" && rainIntensity !== "low")
      return {
        text: "MEDIO",
        color: "text-orange-400",
        bg: "bg-orange-400/20",
        border: "border-orange-400",
      };
    return {
      text: "BAJO",
      color: "text-green-400",
      bg: "bg-green-400/20",
      border: "border-green-400",
    };
  };

  const risk = getRiskLevel();

  const chartData = Array.from({ length: 10 }).map((_, i) => ({
    name: `${i * 2}h`,
    nivel:
      time > i * 10
        ? rainIntensity === "extreme"
          ? i * 0.8
          : rainIntensity === "medium"
            ? i * 0.4
            : i * 0.1
        : 0,
  }));

  return (
    <aside className="w-80 bg-[#0D2B4E] border-l border-[#1A5F8A] p-6 flex flex-col gap-6 z-10 shadow-lg overflow-y-auto">
      <div>
        <h2 className="text-sm font-semibold uppercase text-gray-400 mb-4 tracking-wider">
          Nivel de Riesgo Global
        </h2>
        <div
          className={`p-4 rounded-xl border-2 flex items-center justify-between ${risk.bg} ${risk.border} transition-colors duration-500`}
        >
          <span className={`text-xl font-bold ${risk.color}`}>{risk.text}</span>
          {simulationState === "critical" && (
            <AlertTriangle className="w-6 h-6 text-red-500 animate-pulse" />
          )}
        </div>
      </div>

      {simulationState === "critical" && (
        <div className="bg-red-500/10 border border-red-500 p-4 rounded-lg flex flex-col gap-2 transition-all duration-300">
          <div className="flex items-center gap-2 text-red-500 font-bold">
            <AlertTriangle className="w-5 h-5" />
            <span>ALERTA CRÍTICA</span>
          </div>
          <p className="text-sm text-red-200">
            El canal principal ha superado su capacidad máxima. Se recomienda
            evacuación preventiva.
          </p>
        </div>
      )}

      <div>
        <h2 className="text-sm font-semibold uppercase text-gray-400 mb-4 tracking-wider">
          Nivel de Agua (m)
        </h2>
        <div className="h-48 w-full bg-[#071628]/50 rounded-lg p-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorNivel" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor={
                      simulationState === "critical" ? "#EF4444" : "#3B82F6"
                    }
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor={
                      simulationState === "critical" ? "#EF4444" : "#3B82F6"
                    }
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1A5F8A"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="#60A5FA"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#60A5FA"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#071628",
                  borderColor: "#1A5F8A",
                  color: "white",
                }}
                itemStyle={{ color: "#60A5FA" }}
              />
              <Area
                type="monotone"
                dataKey="nivel"
                stroke={simulationState === "critical" ? "#EF4444" : "#3B82F6"}
                fillOpacity={1}
                fill="url(#colorNivel)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-[#1A5F8A]">
        <button className="w-full py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium border border-[#1A5F8A] hover:bg-[#1A5F8A] transition-colors text-white">
          <Download className="w-4 h-4" />
          Exportar Reporte
        </button>
      </div>
    </aside>
  );
}
