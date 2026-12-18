import moment from "moment";
import { useState } from "react";
import TransactionInfoCard from "./TransactionInfoCard";
import { Download, LoaderCircle, Mail } from "lucide-react";

const ExpenseList = ({ transactions, onDelete, onDownload, onEmail }) => {
  const [emailLoading, setEmailLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);

  const handleOnEmail = async () => {
    setEmailLoading(true);
    try {
      await onEmail();
    } finally {
      setEmailLoading(false);
    }
  };

  const handleOnDownload = async () => {
    setDownloadLoading(true);
    try {
      await onDownload();
    } finally {
      setDownloadLoading(false);
    }
  };
  
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Expense Sources</h5>
        <div className="flex items-center justify-end gap-2">
          <button
            disabled={emailLoading}
            onClick={handleOnEmail}
            className="flex items-center btn-gray rounded-lg transition-color duration-300"
          >
            {emailLoading ? (
              <>
                <LoaderCircle size={15} className="animate-spin" /> Emailing...
              </>
            ) : (
              <>
                <Mail size={15} />
                Email
              </>
            )}
          </button>
          <button
            disabled={downloadLoading}
            onClick={handleOnDownload}
            className="flex items-center btn-gray rounded-lg transition-color duration-300"
          >
            {downloadLoading ? (
              <>
                <LoaderCircle size={15} className="animate-spin" />{" "}
                Downloading...
              </>
            ) : (
              <>
                <Download size={15} /> Download
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {transactions?.map((expense) => (
          <TransactionInfoCard
            key={expense.id}
            icon={expense.icon}
            title={expense.name}
            date={moment(expense.date).format("Do MMM YYYY")}
            amount={expense.amount}
            type="expense"
            onDelete={() => onDelete(expense.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default ExpenseList;