import AspireLogo from "../../icons/Aspire Logo.svg";
import MobileLogo from "../../icons/Mobile Logo.svg";
import HomeIcon from "../../icons/Home.svg";
import CardIcon from "../../icons/Card.svg";
import PaymentsIcon from "../../icons/Payments.svg";
import CreditIcon from "../../icons/Credit.svg";
import AccountIcon from "../../icons/Account.svg";

/**
 * Sidebar component to display the navigation menu
 * @returns Sidebar component
 *
 * @author Madhusudhana R K
 */
const Sidebar: React.FC = () => {
  return (
    <aside
      className="w-[340px] h-screen bg-[#0C365A] pt-[48px] pl-[48px] shadow-md flex flex-col max-md:justify-end 
      max-md:w-full max-md:max-w-full max-md:h-auto max-md:fixed max-md:bottom-0 max-md:left-0 max-md:right-0 max-md:pt-0 max-md:pl-0 max-md:shadow-none max-md:bg-[#0C365A] max-md:z-50"
    >
      {/* Mobile logo */}
      <div className="hidden max-md:block">
        <div className="fixed top-4 right-4 z-50">
          <img src={MobileLogo} alt="Mobile Logo" className="h-8" />
        </div>
      </div>
      {/* Desktop logo and tagline */}
      <div className="max-md:hidden">
        <div className="flex items-center mb-8">
          <img src={AspireLogo} alt="Aspire Logo" className="h-10 mr-3" />
        </div>
        <div className="mt-8 mb-6 min-w-[237px]">
          <p className="font-normal text-white leading-[20px] m-0 opacity-30">
            Trusted way of banking for 3,000+ SMEs and startups in Singapore
          </p>
        </div>
      </div>
      {/* Nav: desktop left, mobile bottom fixed */}
      <nav className="w-full max-md:mb-0">
        <ul className="text-white list-none flex-col max-md:flex max-md:flex-row max-md:justify-between max-md:items-center max-md:gap-0 max-md:px-2 max-md:py-0">
          {(() => {
            const navLinkClass =
              "flex items-center gap-3 py-8 px-4 rounded hover:bg-[#17416a] font-medium transition max-md:py-3 max-md:px-2 max-md:rounded-none max-md:justify-center max-md:flex-1 max-md:text-[#DDDDDD]";
            return (
              <>
                <li>
                  <a
                    href="#home"
                    className={`${navLinkClass} text-white flex-col items-center justify-center`}
                  >
                    <img
                      src={HomeIcon}
                      alt="Home"
                      className="w-5 h-5 opacity-80 max-md:opacity-100"
                      style={{ color: undefined }}
                    />
                    <span className="max-md:hidden">Home</span>
                    <span className="md:hidden block text-[#DDDDDD] text-[9px] leading-none mt-1">
                      Home
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#cards"
                    className={`${navLinkClass} font-bold active text-aspireGreen flex-col items-center justify-center`}
                  >
                    <img
                      src={CardIcon}
                      alt="Cards"
                      className="w-5 h-5 opacity-80 max-md:opacity-100"
                      style={{ color: undefined }}
                    />
                    <span className="max-md:hidden">Cards</span>
                    <span className="md:hidden block text-[#DDDDDD] text-[9px] leading-none mt-1">
                      Cards
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#payments"
                    className={`${navLinkClass} flex-col items-center justify-center`}
                  >
                    <img
                      src={PaymentsIcon}
                      alt="Payments"
                      className="w-5 h-5 opacity-80 max-md:opacity-100"
                      style={{ color: undefined }}
                    />
                    <span className="max-md:hidden">Payments</span>
                    <span className="md:hidden block text-[#DDDDDD] text-[9px] leading-none mt-1">
                      Payments
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#credit"
                    className={`${navLinkClass} flex-col items-center justify-center`}
                  >
                    <img
                      src={CreditIcon}
                      alt="Credit"
                      className="w-5 h-5 opacity-80 max-md:opacity-100"
                      style={{ color: undefined }}
                    />
                    <span className="max-md:hidden">Credit</span>
                    <span className="md:hidden block text-[#DDDDDD] text-[9px] leading-none mt-1">
                      Credit
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#settings"
                    className={`${navLinkClass} flex-col items-center justify-center`}
                  >
                    <img
                      src={AccountIcon}
                      alt="Settings"
                      className="w-5 h-5 opacity-80 max-md:opacity-100"
                      style={{ color: undefined }}
                    />
                    <span className="max-md:hidden">Settings</span>
                    <span className="md:hidden block text-[#DDDDDD] text-[9px] leading-none mt-1">
                      Settings
                    </span>
                  </a>
                </li>
              </>
            );
          })()}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
