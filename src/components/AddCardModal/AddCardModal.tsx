import React, { useState } from "react";

interface AddCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, number: string) => void;
}

/**
 * AddCardModal component to display a modal for adding a new card
 * @param param0 - Props for the AddCardModal component
 * @param isOpen - Flag to control modal visibility
 * @param onClose - Callback function to close the modal
 * @param onAdd - Callback function to add a new card
 * @returns AddCardModal component
 *
 * @author Madhusudhana R K
 */

const AddCardModal: React.FC<AddCardModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");

  // Luhn algorithm for card number validation
  function isValidCardNumber(num: string) {
    const clean = num.replace(/\D/g, "");
    if (clean.length !== 16) return false;
    let sum = 0;
    for (let i = 0; i < 16; i++) {
      let digit = parseInt(clean[15 - i], 10);
      if (i % 2 === 1) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }
    return sum % 10 === 0;
  }

  const handleAdd = () => {
    if (!name.trim()) {
      setError("Card name is required");
      return;
    }
    if (!/^\d{16}$/.test(number.replace(/\s/g, ""))) {
      setError("Card number must be 16 digits");
      return;
    }
    if (!isValidCardNumber(number)) {
      setError("Invalid card number");
      return;
    }
    setError("");
    onAdd(name, number);
    setName("");
    setNumber("");
    onClose();
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 w-96 shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-aspireBlue">Add New Card</h2>
        <label
          className="block text-sm font-medium text-gray-700 mb-1"
          htmlFor="cardName"
        >
          Card Name
        </label>
        <input
          id="cardName"
          type="text"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 text-aspireBlue"
          placeholder="Card Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label
          className="block text-sm font-medium text-gray-700 mb-1"
          htmlFor="cardNumber"
        >
          Card Number
        </label>
        <input
          id="cardNumber"
          type="text"
          inputMode="numeric"
          pattern="[0-9 ]*"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 text-aspireBlue"
          placeholder="Card Number (16 digits)"
          value={number}
          maxLength={19}
          onChange={(e) =>
            setNumber(
              e.target.value
                .replace(/[^\d]/g, "")
                .replace(/(\d{4})(?=\d)/g, "$1 ")
            )
          }
        />
        {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
        <div className="flex justify-end space-x-2">
          <button className="px-4 py-2 bg-gray-200 rounded" onClick={onClose}>
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-green-500 text-white rounded"
            onClick={handleAdd}
            disabled={!name.trim() || !number.trim()}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCardModal;
