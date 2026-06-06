import { cn } from "@/lib/utils";
import { ChangeHandlerEvent } from "@/types/common";
import React from "react";
import { CiSearch } from "react-icons/ci";



type SearchInputProps = {
  handleChange: (e: ChangeHandlerEvent) => void;
  placeholder: string;
};
export default function SearchInput({handleChange,placeholder}:SearchInputProps) {
  return (
    <div  className="flex items-center relative p-0">
      <button type="submit" className=" absolute right-2 z-30 ">
        <CiSearch className="text-2xl text-[#09090B]" />
      </button>
      <input
        type="text"
        name="search"
        onChange={handleChange}
        placeholder={placeholder}
        className={cn(
          "file:text-foreground font-medium placeholder:text-muted-foreground  bg-white selection:text-primary-foreground placeholder-[#09090B] dark:bg-input/30  h-9 w-full min-w-0 py-5    rounded-lg px-10  text-base  shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        )}
      />
    </div>
  );
}
