import AspireLogo from "../../icons/Aspire Logo-1.svg";
import VisaLogo from "../../icons/Visa Logo.svg";

export interface CardProps {
  name: string;
  number: string;
  expiry: string;
  showFullNumber?: boolean;
}

/**
 * Card component to display card information
 * @param param0 - Props for the card component
 * @param name - Name of the cardholder
 * @param number - Card number
 * @param expiry - Card expiry date
 * @param showFullNumber - Flag to show full card number or masked
 * @returns Card component
 *
 * @author Madhusudhana R K
 */
const Card: React.FC<CardProps> = ({
  name,
  number,
  expiry,
  showFullNumber,
}) => {
  const getMaskedGroups = (number: string) => {
    if (showFullNumber) {
      return (
        <span className="text-white text-14 font-bold tracking-widest select-none">
          {number}
        </span>
      );
    }
    const clean = number.replace(/\s+/g, "");
    const last4 = clean.slice(-4);
    return (
      <div className="flex items-center gap-[14pt]">
        {Array(3)
          .fill(null)
          .map((_, groupIdx) => (
            <div key={groupIdx} className="flex gap-[3.5pt]">
              {Array(4)
                .fill(null)
                .map((_, i) => (
                  <span
                    key={i}
                    className="inline-block bg-white rounded-full w-[12.04px] h-[12.04px]"
                  ></span>
                ))}
            </div>
          ))}
        <span className="text-white text-14 font-bold tracking-widest select-none">
          {last4}
        </span>
      </div>
    );
  };
  return (
    <div className="w-[414px] h-[248px] bg-aspireGreen rounded-xl shadow-lg p-6 flex flex-col justify-between text-white relative overflow-hidden max-md:w-full max-md:h-auto max-md:aspect-[414/248]">
      <div className="flex justify-end mb-2">
        <img src={AspireLogo} alt="Aspire Logo-1" className="h-6" />
      </div>
      <div className="font-bold text-[24px] tracking-[0.58pt] mb-8">{name}</div>
      <div className="mb-2">{getMaskedGroups(number)}</div>
      <div className="flex items-start w-full mt-2 text-13">
        <span className="font-bold mr-8">Thru: {expiry}</span>
        <span className="flex items-start font-bold">
          CVV:
          <span className="text-24"> ***</span>
        </span>
      </div>
      <img
        src={VisaLogo}
        alt="Visa Logo"
        className="absolute right-6 bottom-6 w-auto"
      />
    </div>
  );
};

export default Card;
