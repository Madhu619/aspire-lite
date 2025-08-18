import React from "react";

interface CardTransactionsPanelProps {
  transactions: any[];
}

const CardTransactionsPanel: React.FC<CardTransactionsPanelProps> = ({
  transactions,
}) => (
  <div className="bg-white rounded-2xl p-4 shadow-md w-full">
    <div className="font-semibold text-base mb-2">Recent Transactions</div>
    <ul className="divide-y divide-gray-100">
      {transactions.length === 0 ? (
        <li className="text-gray-400 text-sm py-4 text-center">
          No transactions found.
        </li>
      ) : (
        transactions.map((tx, idx) => (
          <li key={idx} className="flex justify-between items-center py-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100"
                style={{ backgroundColor: tx.bgColor || "#F4F8FB" }}
              >
                {tx.logo && (
                  <img src={tx.logo} alt={tx.merchant} className="w-5 h-5" />
                )}
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-sm">{tx.merchant}</span>
                <span className="text-xs text-gray-400">{tx.date}</span>
              </div>
            </div>
            <span
              className={`font-semibold text-sm ${
                tx.amount < 0 ? "text-red-500" : "text-aspireGreen"
              }`}
            >
              {tx.amount < 0 ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
            </span>
          </li>
        ))
      )}
    </ul>
  </div>
);

export default CardTransactionsPanel;
