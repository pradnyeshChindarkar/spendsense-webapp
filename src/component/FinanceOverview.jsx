import { addThousandSeparator } from "../util/utils/addThousandSeparator";
import CustomPieChart from "./CustomPieChart";

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {
  const COLORS = ["#47B39C", "#FFC154", "#EC6B56"];

  const balanceData = [
    { name: "Total Balance", amount: totalBalance },
    { name: "Total Income", amount: totalIncome },
    { name: "Total Expenses", amount: totalExpense },
  ];
  return (
    <div className="card">
      <div className="flex items-center justify-betwen">
        <h5 className="text-lg">Financial Overview</h5>
      </div>
      {/* Custom Pie Chart */}
      <CustomPieChart
        data={balanceData}
        label="Total Balance"
        totalAmount={`₹${addThousandSeparator(totalBalance)}`}
        colors={COLORS}
        showTextAnchor
      />
    </div>
  );
};
export default FinanceOverview;
