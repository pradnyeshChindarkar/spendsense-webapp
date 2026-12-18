import { Search } from "lucide-react";
import Dashboard from "../component/Dashboard";
import { useUser } from "../hooks/useUser";
import { useEffect, useState } from "react";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import TransactionInfoCard from "../component/TransactionInfoCard";
import moment from "moment";

const Filter = () => {
  useUser();

  const [type, setType] = useState("income");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [keyword, setKeyword] = useState("");
  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortOrder] = useState("asc");
  const [transactions, setTransactions] = useState([]);
  const [loading, setloading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setloading(true);
    console.log(type, startDate, endDate, keyword, sortField, sortOrder);
    try {
      const response = await axiosConfig.post(API_ENDPOINTS.APPLY_FILTERS, {
        type,
        startDate,
        endDate,
        keyword,
        sortField,
        sortOrder,
      });
      setTransactions(response.data);
    } catch (error) {
      console.log("Failed to fetch transactions:", error);
      toast.error(
        error.message ||
          "Failed to fetch transactions. Please try again later.",
      );
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    console.log("Updated transactions:", transactions);
  }, [transactions]);

  return (
    <Dashboard activeMenu="Filters">
      <div className="my-5 mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Filter Transactions</h2>
        </div>
        <div className="card p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h5 className="text-lg font-semibold">Select the filters</h5>
          </div>
          <form className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-4">
            <div>
              <label htmlFor="type" className="block text-sm font-medium mb-1">
                Type
              </label>
              <select
                value={type}
                id="type"
                className="w-full border border-gray-500 rounded-full px-2 py-2"
                onChange={(e) => setType(e.target.value)}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="startDate"
                className="block text-sm font-medium mb-1"
              >
                Start Date
              </label>
              <input
                value={startDate}
                type="date"
                id="startDate"
                className="w-full border border-gray-500 rounded-full px-3 py-2"
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="endDate"
                className="block text-sm font-medium mb-1"
              >
                End Date
              </label>
              <input
                value={endDate}
                type="date"
                id="endDate"
                className="w-full border border-gray-500 rounded-full px-3 py-2"
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="sortField"
                className="block text-sm font-medium mb-1"
              >
                Sort By Field
              </label>
              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value)}
                id="sortField"
                className="w-full border border-gray-500 rounded-full px-2 py-2"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
                <option value="category">Category</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="sortOrder"
                className="block text-sm font-medium mb-1"
              >
                Sort Order
              </label>

              <select
                value={sortOrder}
                id="sortOrder"
                className="w-full border border-gray-500 rounded-full px-2 py-2"
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>

            <div className="sm:col-span-1 md:col-span-1 flex items-end">
              <div className="w-full">
                <label
                  htmlFor="keyword"
                  className="block text-sm font-medium mb-1"
                >
                  Search
                </label>
                <input
                  value={keyword}
                  id="keyword"
                  type="text"
                  placeholder="Search..."
                  className="w-full border border-gray-500 rounded-full px-3 py-2"
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
              <button
                onClick={handleSearch}
                className="ml-2 mb-1 p-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded-full flex items-center justify-center cursor-pointer"
              >
                <Search size={20} />
              </button>
            </div>
          </form>
        </div>

        <div className="card p-4">
          <div className="flex justify-between items-center mb-4">
            <p className="text-lg font-semibold">Transactions</p>
          </div>
          {transactions.length === 0 && !loading && (
            <p className="text-gray-500">
              Select the filters and click apply to filter the transactions.
            </p>
          )}

          {loading && <p className="text-gray-500">Loading Transactions...</p>}

          {transactions.map((transaction) => (
            <TransactionInfoCard
              key={transaction.id}
              title={transaction.name}
              icon={transaction.icon}
              date={moment(transaction.date).format("Do MMM YYYY")}
              amount={transaction.amount}
              type={type}
              hideDeleteBtn
            />
          ))}
        </div>
      </div>
    </Dashboard>
  );
};

export default Filter;
