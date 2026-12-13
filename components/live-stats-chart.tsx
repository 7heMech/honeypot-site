"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import { abbreviateNumber, formatNumber } from "@/lib/stats-format";
import { useIsMobile } from "@/hooks/use-mobile";

export function LiveStatsChart({ data }: {
  data?: {
    date: string;
    bans: number;
    servers: number;
  }[]
}) {
  const isMobile = useIsMobile();
  if (!data?.length) return null;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--border)"
          vertical={false}
        />
        <XAxis
          dataKey="date"
          xAxisId="main"
          type="category"
          tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          axisLine={{ stroke: "var(--border)" }}
          tickLine={false}
        />
        <XAxis
          xAxisId="boring"
          type="number"
          domain={[0, 2]}
          hide
        />
        <YAxis
          yAxisId="left"
          orientation="left"
          domain={['auto', 'auto']}
          tick={{ fill: "var(--chart-2)", fontSize: 12 }}
          axisLine={{ stroke: "var(--border)" }}
          tickLine={false}
          tickFormatter={abbreviateNumber}
          hide={isMobile}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          domain={['auto', 'auto']}
          tick={{ fill: "var(--chart-1)", fontSize: 12 }}
          axisLine={{ stroke: "var(--border)" }}
          tickLine={false}
          tickFormatter={abbreviateNumber}
          hide={isMobile}
        />
        <ReferenceLine xAxisId="boring" x={1} yAxisId={"left"} strokeDasharray="3 3" stroke="var(--border)" strokeWidth={1} />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--popover)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            color: "var(--popover-foreground)",
          }}
          labelStyle={{ color: "var(--popover-foreground)", fontWeight: "bold" }}
          formatter={(value) => formatNumber(value as number)}
          separator=": "
        />
        <Line
          yAxisId="left"
          xAxisId="main"
          type="monotone"
          dataKey="bans"
          stroke="var(--chart-2)"
          strokeWidth={2}
          dot={{ fill: "var(--chart-2)", strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6 }}
          isAnimationActive={false}
        />
        <Line
          yAxisId="right"
          xAxisId="main"
          type="monotone"
          dataKey="servers"
          stroke="var(--chart-1)"
          strokeWidth={2}
          dot={{
            fill: "var(--chart-1)",
            strokeWidth: 0,
            r: 4,
          }}
          activeDot={{ r: 6 }}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
