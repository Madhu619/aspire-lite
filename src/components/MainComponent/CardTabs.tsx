import React from "react";

interface CardTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const CardTabs: React.FC<CardTabsProps> = ({ activeTab, setActiveTab }) => (
  <div className="flex gap-2 flex-wrap max-md:fixed max-md:top-[104px] max-md:left-0 max-md:w-full max-md:bg-aspireBlue max-md:text-white">
    <button
      className={`px-4 py-2 -mb-px border-b-2 font-medium focus:outline-none transition-colors ${
        activeTab === "debit"
          ? "border-aspireGreen text-aspireGreen"
          : "border-transparent text-gray-400 hover:text-aspireGreen"
      }`}
      onClick={() => setActiveTab("debit")}
    >
      My debit cards
    </button>
    <button
      className={`px-4 py-2 -mb-px border-b-2 font-medium focus:outline-none transition-colors ${
        activeTab === "company"
          ? "border-aspireGreen text-aspireGreen"
          : "border-transparent text-gray-400 hover:text-aspireGreen"
      }`}
      onClick={() => setActiveTab("company")}
    >
      All company cards
    </button>
  </div>
);

export default CardTabs;
