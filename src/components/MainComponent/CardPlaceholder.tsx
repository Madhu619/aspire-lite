import React from "react";
import Card from "../Card/Card";
import EyeIcon from "../../icons/remove_red_eye-24px.svg";

interface CardPlaceholderProps {
  cards: any[];
  activeCard: number;
  setActiveCard: (idx: number) => void;
  showCardNumber: boolean;
  setShowCardNumber: (show: boolean) => void;
}

const CardPlaceholder: React.FC<CardPlaceholderProps> = ({
  cards,
  activeCard,
  setActiveCard,
  showCardNumber,
  setShowCardNumber,
}) => (
  <div className="flex flex-col items-end gap-4 w-full md:w-auto max-md:fixed max-md:top-[152px] max-md:left-0 max-md:w-full max-md:bg-aspireBlue">
    <div
      className="flex items-center gap-2 mt-3 cursor-pointer select-none max-md:hidden"
      onClick={() => setShowCardNumber(!showCardNumber)}
    >
      <img src={EyeIcon} alt="Show card number" className="w-5 h-5" />
      <span
        className={`$${
          showCardNumber ? "text-gray-400" : "text-aspireGreen"
        } font-semibold`}
      >
        Show card number
      </span>
    </div>
    <div className="relative flex flex-col items-center w-full">
      <div className="transition-all duration-300 w-full flex justify-center">
        <Card
          name={cards[activeCard].name}
          number={cards[activeCard].number}
          expiry={cards[activeCard].expiry}
          showFullNumber={showCardNumber}
        />
      </div>
      <div className="flex gap-2 mt-4">
        {cards.map((_: any, idx: number) => (
          <button
            key={idx}
            className={`h-2 rounded-full bg-aspireGreen transition-all duration-300 focus:outline-none ${
              activeCard === idx ? "w-4" : "w-2 opacity-20"
            }`}
            aria-label={`Show card ${idx + 1}`}
            onClick={() => setActiveCard(idx)}
          />
        ))}
      </div>
    </div>
  </div>
);

export default CardPlaceholder;
