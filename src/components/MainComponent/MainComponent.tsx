import React, { useState } from "react";
import CardHeader from "./CardHeader";
import CardTabs from "./CardTabs";
import CardPlaceholder from "./CardPlaceholder";
import CardActions from "./CardActions";
import CardDetailsPanel from "./CardDetailsPanel";
import CardTransactionsPanel from "./CardTransactionsPanel";
import CardCarousel from "../CardCarousel/CardCarousel";
import FileStorage from "../../icons/file-storage.svg";
import Flights from "../../icons/flights.svg";
import MegaPhone from "../../icons/megaphone.svg";
import sampleData from "../../sample-data.json";
import BoxIcon from "../../icons/box.svg";
import AddCardModal from "../AddCardModal/AddCardModal";
import DownArrow from "../../icons/down-arrow.svg";
import UpArrow from "../../icons/down-arrow-1.svg";

const MainComponent: React.FC = () => {
  const [activeTab, setActiveTab] = useState("debit");
  const [activeCompanyCard, setActiveCompanyCard] = useState(0);
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);
  const allCards = (sampleData as any).cards;
  const cards = allCards.filter((c: any) => c.type === "debit");
  const logoMap: any = {
    "file-storage.svg": FileStorage,
    "flights.svg": Flights,
    "megaphone.svg": MegaPhone,
  };
  const transactions = (sampleData as any).transactions.map((txn: any) => ({
    ...txn,
    logo: logoMap[String(txn.logo)] || FileStorage,
  }));
  const [activeCard, setActiveCard] = useState(0);
  const [showCardNumber, setShowCardNumber] = useState(false);

  return (
    <main className="flex-1 md:p-10 bg-white md:min-h-screen max-md:bg-aspireBlue max-md:text-white max-md:w-full">
      <CardHeader
        isAddCardOpen={isAddCardOpen}
        setIsAddCardOpen={setIsAddCardOpen}
      />
      <CardTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      {/* Spacer for fixed header/tabs on mobile */}
      <div className="max-md:h-[152px]" />
      <section className="max-md:overflow-visible max-md:pt-0">
        {activeTab === "debit" && (
          <div className="max-w-4xl bg-white border border-gray-200 max-md:border-none rounded-xl shadow-lg md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 max-md:border-0">
            {/* Left column: card placeholder + actions */}
            <div className="flex flex-col gap-4 w-full md:w-[414px]">
              <CardPlaceholder
                cards={cards}
                activeCard={activeCard}
                setActiveCard={setActiveCard}
                showCardNumber={showCardNumber}
                setShowCardNumber={setShowCardNumber}
              />
              <div className="max-md:h-[320px] bg-aspireBlue" />
              <CardActions />
            </div>
            {/* Right column: card details and transactions */}
            <div className="flex-1 flex flex-col gap-4 items-end w-full md:w-auto  max-md:z-20">
              <details className="rounded-[16px] border border-gray-100 shadow-[0_4px_24px_0_#0000000A] backdrop-blur-[8px] p-0 overflow-hidden w-[366px] max-md:w-full group">
                <summary className="font-semibold bg-aspireBlueLight cursor-pointer flex items-center h-[72px] px-6 relative select-none">
                  <span className="ml-3 text-aspireBlue">Card Details</span>
                  <span className="ml-auto flex items-center">
                    <img
                      src={DownArrow}
                      alt="toggle"
                      className="w-5 h-5 group-open:hidden"
                    />
                    <img
                      src={UpArrow}
                      alt="toggle"
                      className="w-5 h-5 hidden group-open:inline"
                    />
                  </span>
                </summary>
                <div className="pt-4 text-gray-600 text-sm px-6 pb-4 bg-white">
                  <CardDetailsPanel card={cards[activeCard]} />
                </div>
              </details>
              <details className="rounded-[16px] border border-gray-100 shadow-[0_4px_24px_0_#0000000A] backdrop-blur-[8px] p-0 overflow-hidden w-[366px] max-md:w-full group">
                <summary className="font-semibold bg-aspireBlueLight cursor-pointer flex items-center h-[72px] px-6 relative select-none">
                  <span className="ml-3 text-aspireBlue">
                    Recent Transactions
                  </span>
                  <span className="ml-auto flex items-center">
                    <img
                      src={DownArrow}
                      alt="toggle"
                      className="w-5 h-5 group-open:hidden"
                    />
                    <img
                      src={UpArrow}
                      alt="toggle"
                      className="w-5 h-5 hidden group-open:inline"
                    />
                  </span>
                </summary>
                <CardTransactionsPanel
                  transactions={transactions.filter(
                    (t: any) => t.cardId === cards[activeCard].cardId
                  )}
                />
              </details>
            </div>
          </div>
        )}
        {activeTab === "company" && (
          <div className="max-w-4xl mt-4 max-md:border-none rounded-xl shadow-lg md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 max-md:border-0">
            <CardCarousel
              cards={allCards}
              activeCard={activeCompanyCard}
              onCardSelect={setActiveCompanyCard}
            />
          </div>
        )}
      </section>
    </main>
  );
};

export default MainComponent;
