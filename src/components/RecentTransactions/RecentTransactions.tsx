import BusinessFinance from "../../icons/business-and-finance.svg";

interface Transaction {
  id: number;
  cardId?: number;
  merchant: string;
  date: string;
  amount: number;
  type: string;
  description: string;
  logo: string;
  bgColor: string;
}

interface RecentTransactionsProps {
  transactions: Transaction[];
}

/**
 * RecentTransactions component to display a list of recent transactions
 * @param param0 - Props for the RecentTransactions component
 * @returns RecentTransactions component
 *
 * @author Madhusudhana R K
 */
const RecentTransactions: React.FC<RecentTransactionsProps> = ({
  transactions,
}) => {
  return (
    <div className=" bg-white rounded-lg shadow-md max-w-md mx-auto">
      <div className="space-y-4 p-4">
        {transactions.map((txn) => (
          <div
            key={txn.id}
            className="flex items-center justify-between border-b pb-3 last:border-none"
          >
            {/* Left Side */}
            <div className="flex items-center space-x-3">
              <div
                className="w-12 h-12 flex items-center justify-center rounded-full"
                style={{ backgroundColor: txn.bgColor }}
              >
                <img src={txn.logo} alt={txn.merchant} className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold font-14">{txn.merchant}</p>
                <p className="text-sm text-10 text-aspireGray">{txn.date}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center w-6 h-5 justify-center rounded-full bg-aspireLink">
                    <img src={BusinessFinance} alt="business and finance" />
                  </div>
                  <p className="text-12 font-semibold text-aspireLink m-0">
                    {txn.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <p
              className={`font-semibold ${
                txn.amount > 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              {txn.amount > 0
                ? `+ S$${txn.amount}`
                : `- S$${Math.abs(txn.amount)}`}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center mt-4 bg-aspireBgLight border border-aspireBorderLight rounded">
        <button className="text-13  font-semibold text-green-600 hover:underline p-4">
          View all card transactions
        </button>
      </div>
    </div>
  );
};

export default RecentTransactions;
