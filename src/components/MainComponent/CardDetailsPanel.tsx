import React from "react";

interface CardDetailsPanelProps {
  card: any;
}

const CardDetailsPanel: React.FC<CardDetailsPanelProps> = ({ card }) => (
  <div className="bg-white rounded-2xl p-4 shadow-md w-full">
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-gray-500 text-xs">
        <span>Card Holder</span>
        <span>Card Type</span>
      </div>
      <div className="flex justify-between font-semibold text-base">
        <span>{card.name}</span>
        <span>{card.type || "Visa"}</span>
      </div>
      <div className="flex justify-between text-gray-500 text-xs mt-2">
        <span>Expiry</span>
        <span>CVV</span>
      </div>
      <div className="flex justify-between font-semibold text-base">
        <span>{card.expiry}</span>
        <span>{card.cvv || "***"}</span>
      </div>
    </div>
  </div>
);

export default CardDetailsPanel;
