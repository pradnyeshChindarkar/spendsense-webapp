import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const CustomExpenseLineChart = ({ data }) => {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fc1f1f" stopOpacity={0.35} />
              <stop offset="65%" stopColor="#ec2020" stopOpacity={0.12} />
              <stop offset="100%" stopColor="#ec2222" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="#E5E7EB"
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#6B7280" }}
          />

          <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />

          <Tooltip
            formatter={(value) => [
              `₹${Number(value).toLocaleString("en-IN")}`,
              "Expense",
            ]}
          />

          <Area
            type="monotone"
            dataKey="totalAmount"
            stroke="#e41a1a"
            strokeWidth={2.5}
            fill="url(#expenseGradient)"
            dot={{
              r: 3,
              fill: "#dd3535",
              stroke: "#de3030",
            }}
            activeDot={{
              r: 6,
              fill: "#f42f2f",
              stroke: "#FFFFFF",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomExpenseLineChart;