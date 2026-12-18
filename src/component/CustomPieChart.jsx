import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const CustomPieChart = ({
  data,
  label,
  totalAmount,
  colors,
  showTextAnchor = false,
}) => {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer  width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={75}
            outerRadius={105}
            paddingAngle={3}
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`}
          />

          <Legend
            verticalAlign="bottom"
            align="center"
            iconType="circle"
            iconSize={9}
          />

          {showTextAnchor && (
            <text
              x="50%"
              y="44%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-gray-500 text-xs"
            >
              {label}
            </text>
          )}

          {showTextAnchor && (
            <text
              x="50%"
              y="53%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-gray-900 text-base font-semibold"
            >
              {totalAmount.replace("&#8377;", "₹")}
            </text>
          )}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomPieChart;
