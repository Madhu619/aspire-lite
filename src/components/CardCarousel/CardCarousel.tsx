import React from "react";
import Card from "../Card/Card";

interface CardType {
  cardId: number;
  name: string;
  number: string;
  expiry: string;
}

interface CardCarouselProps {
  cards: CardType[];
  activeCard?: number;
  onCardSelect?: (idx: number) => void;
}

const CARD_WIDTH =
  typeof window !== "undefined" && window.innerWidth < 500
    ? window.innerWidth - 32
    : 390; // px, responsive for mobile
const CARD_GAP = 24; // px, gap between cards

/**
 *
 * @param param cards the cards list to render
 * @param activeCard the index of the currently active card
 * @param onCardSelect callback function to handle card selection
 * @returns  The card carousel component
 *
 * @author Madhusudhana R K
 */
const CardCarousel: React.FC<CardCarouselProps> = ({
  cards,
  activeCard = 0,
  onCardSelect,
}) => {
  // Only render active and adjacent cards
  const getCardStyle = (idx: number) => {
    if (idx === activeCard) {
      return {
        left: "50%",
        transform: "translateX(-50%) scale(1)",
        zIndex: 2,
        opacity: 1,
      };
    } else if (idx === activeCard - 1) {
      return {
        left: `calc(50% - ${CARD_WIDTH / 2 + CARD_GAP / 2}px)`,
        transform: "translateX(-50%) scale(0.92)",
        zIndex: 1,
        opacity: 0.7,
      };
    } else if (idx === activeCard + 1) {
      return {
        left: `calc(50% + ${CARD_WIDTH / 2 + CARD_GAP / 2}px)`,
        transform: "translateX(-50%) scale(0.92)",
        zIndex: 1,
        opacity: 0.7,
      };
    } else {
      return { display: "none" };
    }
  };

  return (
    <div className="relative w-[414px] h-[280px] mx-auto flex items-center justify-center max-w-full max-md:w-screen max-md:h-[280px] max-md:overflow-hidden">
      <div className="relative w-full h-full">
        {cards.map((card, idx) => (
          <div
            key={card.cardId}
            className="absolute top-0 flex flex-col items-center transition-all duration-300"
            style={{ width: CARD_WIDTH, ...getCardStyle(idx) }}
          >
            <Card {...card} />
          </div>
        ))}
      </div>
      {/* Carousel dot navigation */}
      {onCardSelect && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
          {cards.map((_, idx) => (
            <button
              key={idx}
              className={`h-2 rounded-full bg-aspireGreen transition-all ${
                activeCard === idx ? "w-4" : "w-2 opacity-20"
              }`}
              aria-label={`Show card ${idx + 1}`}
              onClick={() => onCardSelect(idx)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CardCarousel;
