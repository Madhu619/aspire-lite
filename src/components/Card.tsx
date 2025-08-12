import React from "react";

export interface CardProps {
  name: string;
  number: string;
  expiry: string;
}

const Card: React.FC<CardProps> = ({ name, number, expiry }) => {
  return (
    <div className="w-80 h-48 bg-gradient-to-br from-green-400 to-blue-500 rounded-xl shadow-lg p-6 flex flex-col justify-between text-white">
      <div className="text-lg font-semibold">{name}</div>
      <div className="text-2xl tracking-widest font-mono">{number}</div>
      <div className="flex justify-between items-center mt-4">
        <span className="text-sm">VALID THRU</span>
        <span className="text-lg font-bold">{expiry}</span>
      </div>
    </div>
  );
};

export default Card;
