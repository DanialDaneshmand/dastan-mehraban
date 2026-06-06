"use client";

import { ChangeHandlerEvent } from "@/types/common";
import { useState, useRef, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";
import { HiOutlineFilter } from "react-icons/hi";



interface StatusFilterProps {
  filterAndSearchValues: {
    search: string;
    status: string;
  };
  handleChange: (e: ChangeHandlerEvent) => void;

  options: string[];
}

export default function StatusFilter({
  filterAndSearchValues,
  handleChange,
  options,
}: StatusFilterProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div dir="rtl " className="relative inline-flex w-full " ref={ref}>
      {/* Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="
          flex items-center gap-2
          px-4 py-[10] w-full
          bg-white
          shadow-xs 
          rounded-lg
          text-sm text-[#09090B]
          transition cursor-pointer
           justify-between
           font-medium
        "
      >
        <span className=" flex items-center">
          <HiOutlineFilter className="text-[#09090B]text-base" />

          <span>{filterAndSearchValues.status}</span>
        </span>

        <FiChevronDown
          className={`text-[#09090B] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute top-full mt-2 right-0
            w-full
            bg-white
            border border-gray-200
            rounded-xl
            shadow-lg
            overflow-hidden
            z-50
          "
        >
          {options.map((item) => (
            <button
              key={item}
              onClick={() => {
                handleChange({
                  target: {
                    name: "status",
                    value: item,
                  },
                });
                setOpen(false);
              }}
              className={`
                w-full text-right px-4 py-2 text-sm
                hover:bg-gray-100 transition
                ${filterAndSearchValues.status === item ? "bg-gray-100 font-medium" : ""}
              `}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
