import { ArrowRight } from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard";
import moment from "moment";

const RecentTransactions = ({transactions,onMore})=>{
    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <h4 className="text-lg">Recent Transactions</h4>

                <button className="btn-gray rounded-full flex items-center" onClick={onMore}>
                    See more <ArrowRight size={18} className="text-base"/>
                </button>
            </div>

            <div className="mt-6">
                {transactions?.slice(0,5)?.map(item => (
                    <TransactionInfoCard key={item.id} title={item.name} icon={item.icon} date={moment(item.date).format('Do MMM YYY')} amount={item.amount} type={item.type} hideDeleteBtn/>
                ))}
            </div>
        </div>
    )
}
export default RecentTransactions;