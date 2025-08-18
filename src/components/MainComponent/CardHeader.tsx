import React from "react";
import BoxIcon from "../../icons/box.svg";
import AddCardModal from "../AddCardModal/AddCardModal";

interface CardHeaderProps {
  isAddCardOpen: boolean;
  setIsAddCardOpen: (open: boolean) => void;
}

const CardHeader: React.FC<CardHeaderProps> = ({
  isAddCardOpen,
  setIsAddCardOpen,
}) => (
  <header className="md:mb-8 max-md:fixed max-md:top-6 max-md:px-2 max-md:w-full max-md:bg-aspireBlue max-md:text-white max-md:z-40">
    <p className="text-aspireDark max-md:text-white mb-3">Account balance</p>
    <div className="mb-4 flex sm:flex-row items-start sm:items-center justify-between w-full max-w-[900px] gap-3 px-4">
      <div className="flex items-center gap-2 sm:gap-2">
        <div className="w-[40px] h-[28px] bg-aspireGreen rounded-md flex items-center justify-center p-1">
          <span className="text-white font-bold text-[13px]">S$</span>
        </div>
        <span className="text-20 md:text-26 font-bold">3,000</span>
      </div>
      <button
        className="flex items-center gap-2 bg-aspireLink rounded-md px-3 py-1 hover:opacity-90 transition text-white text-13 font-semibold focus:outline-none sm:w-auto justify-center"
        style={{ height: "32px" }}
        onClick={() => setIsAddCardOpen(true)}
      >
        <img src={BoxIcon} alt="New Card" className="w-4 h-4" />
        New Card
      </button>
      <AddCardModal
        isOpen={isAddCardOpen}
        onClose={() => setIsAddCardOpen(false)}
        onAdd={(name) => {
          console.log("Add card:", name);
          setIsAddCardOpen(true);
        }}
      />
    </div>
  </header>
);

export default CardHeader;
