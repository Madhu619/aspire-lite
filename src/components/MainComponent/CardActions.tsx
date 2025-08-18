import React from "react";
import FreezeIcon from "../../icons/Freeze card.svg";
import SpendLimitIcon from "../../icons/Set spend limit.svg";
import GPayIcon from "../../icons/GPay.svg";
import ReplaceIcon from "../../icons/Replace card.svg";
import DeactivateIcon from "../../icons/Deactivate card.svg";

const CardActions: React.FC = () => (
  <div className="flex flex-wrap w-full justify-center max-md:z-20 gap-4 mt-2 rounded-[16px] text-[13px] [&>button]:w-[60px] bg-aspireBlueLight text-aspireBlue py-4">
    <button className="flex flex-col items-center">
      <img src={FreezeIcon} alt="Freeze" className="w-8 h-8 mb-1" />
      Freeze
    </button>
    <button className="flex flex-col items-center">
      <img
        src={SpendLimitIcon}
        alt="Set spend limit"
        className="w-8 h-8 mb-1"
      />
      Set spend limit
    </button>
    <button className="flex flex-col items-center">
      <img src={GPayIcon} alt="Add to GPay" className="w-8 h-8 mb-1" />
      Add to Gpay
    </button>
    <button className="flex flex-col items-center">
      <img src={ReplaceIcon} alt="Replace card" className="w-8 h-8 mb-1" />
      Replace card
    </button>
    <button className="flex flex-col items-center">
      <img src={DeactivateIcon} alt="Cancel card" className="w-8 h-8 mb-1" />
      Cancel card
    </button>
  </div>
);

export default CardActions;
