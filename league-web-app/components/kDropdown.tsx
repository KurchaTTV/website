"use client";
import { useClickOutside } from "@/CustomHook/useClickOutside";
import { ArrowDown } from "@deemlol/next-icons";
import { useRef, useState } from "react";
type HeaderProps = {
  defaultValue: string;
  onValueChange: (value: string) => void;
  items: string[];
};

/**
 * Dropdown, designed to select one option from the list of passed options.
 * @param {defaultValue} defaultValue - inital value displayed on dropdown
 * @param {onValueChange} onValueChange - state setter in parent component for you to use the value in code
 * @param {items} items - list of items, a string array text of which will be displayed on the button
 * @returns
 */
function Dropdown({ defaultValue, onValueChange, items }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const currentRef = useRef<HTMLDivElement | null>(null);
  useClickOutside(currentRef, () => setIsOpen(false));
  //Curently selected dropdown value
  const [dropdownValue, setDropdownValue] = useState<string>(defaultValue);

  const handleChange = (value: string) => {
    setDropdownValue(value);
    onValueChange(value);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div ref={currentRef} className="flex flex-col m-3 relative">
      <div className="flex flex-row border-solid border-white border rounded-xl hover:bg-sky-700 w-full h-full items-center my-2">
        {" "}
        <button
          className="p-1 flex flex-row justify-center items-center text-m w-full"
          type="button"
          onClick={toggleDropdown}
        >
          {dropdownValue}
          <div className="self-center">
            <ArrowDown size={16}></ArrowDown>
          </div>
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col absolute top-full left-0 border-solid border-white border rounded-xl p-2 z-10">
          {items.map((item, index) => (
            <button
              className="border-solid border-white border text-center hover:bg-sky-700 px-1"
              key={item + index}
              onClick={() => handleChange(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
