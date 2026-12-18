import { useEffect, useState } from "react";
import { prepareLineChartData } from "../util/utils/prepareLineChartData";
import { Plus } from "lucide-react";
import CustomExpenseLineChart from "./SimpleExpenseLineChart";

const ExpenseOverview = ({ transactions, onAddExpense }) => {
  const [chartData, setChartData] = useState([]);
  useEffect(() => {
    const result = prepareLineChartData(transactions);
    setChartData(result);
    return () => {};
  }, [transactions]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-lg">Expense Overview</h5>
          <p className="text-xs text-gray-400 mt-0.5">
            Track your spendings over time and analyze your expense trends.
          </p>
        </div>
        <button
          onClick={onAddExpense}
          className="flex items-center font-medium text-sm cursor-pointer bg-red-200/60 p-2 rounded-lg"
        >
          <Plus size={15} className="text-lg" /> Add Expense
        </button>
      </div>
      <div className="mt-10">
        <CustomExpenseLineChart data={chartData} />
      </div>
    </div>
  );
};

export default ExpenseOverview;