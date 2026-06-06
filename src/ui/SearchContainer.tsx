"use client";

import { cn } from "@/lib/utils";
import { CiSearch } from "react-icons/ci";

type SearchContainerType = {
  className?: string;
};

// export default function SearchContainer({ className }: SearchContainerType) {
//   return (
//     <div className="w-full flex  items-center ">
//       <input
//         type="text"
        // placeholder="جستجو"
        // className={cn(
        //   "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30  h-9 w-full min-w-0 py-5  bg-[#F7F7F7]  rounded-full px-5  text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        //   "",
        //   "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        //   className,
        // )}
//       />
//       <span className="-mr-9">
//         <CiSearch className="text-2xl text-[#888888]"/>
//       </span>
//     </div>
//   );
// }



import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

function Search({ className }: SearchContainerType) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const searchInput = form.search as HTMLInputElement;
    const searchValue = searchInput.value;

    const newParams = new URLSearchParams(searchParams.toString());

    if (searchValue) {
      newParams.set("search", searchValue);
    } else {
      newParams.delete("search");
    }

    router.push(`${pathname}?${newParams.toString()}`, { scroll: false });
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="flex items-center">
        <input
          type="text"
          name="search"
          placeholder="جستجو"
        className={cn(
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30  h-9 w-full min-w-0 py-5  bg-[#F7F7F7]  rounded-full px-5  text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          className,
        )}
        
        />
        <button
          
          type="submit"
          className="-mr-9 cursor-pointer"
        >
          <CiSearch className="text-2xl text-[#888888]"/>
        </button>
      </form>
    </div>
  );
}

export default Search;
