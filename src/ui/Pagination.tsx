"use client";
import React from "react";
import { FiChevronRight, FiChevronLeft, FiChevronDown } from "react-icons/fi";

// تابع کمکی برای تبدیل اعداد به فارسی
const toPersianDigits = (n: number | string): string => {
  return n.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[parseInt(d)]);
};

interface StyledPaginationProps {
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number | ((prev: number) => number)) => void;
  rowsPerPage?: number;
}

const StyledPagination: React.FC<StyledPaginationProps> = ({
  currentPage,
  totalPages,
  setCurrentPage,
  rowsPerPage = 10,
}) => {
  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    if (totalPages <= 4) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1, 2);
      pages.push("...");
      pages.push(totalPages - 1, totalPages);
    }
    return pages;
  };

  return (
    <div className="py-4 bg-white border-t border-gray-100 flex flex-row-reverse items-center justify-center sm:justify-between dir-ltr font-[vazirmatn]">
      {/* بخش سمت چپ: انتخاب تعداد ردیف */}
      <div className="hidden sm:block">
        <div className="flex  items-center gap-2 border border-gray-200 rounded-xl px-3 py-1.5 text-gray-500 text-[13px] cursor-pointer hover:bg-gray-50 transition-colors select-none group">
          {/* نمایش تعداد ردیف به فارسی */}
          <span className="font-medium">
            {toPersianDigits(rowsPerPage)} ردیف
          </span>
        </div>
      </div>
      {/* بخش سمت راست: شماره صفحات و فلش‌ها */}
      <div className="flex items-center gap-1 ">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          className="p-2 text-gray-400 hover:text-gray-700  disabled:opacity-20 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <FiChevronRight size={22} />
        </button>
        <div className="flex items-center gap-1.5">
          {getPageNumbers().map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`dots-${index}`}
                  className="px-2 text-gray-300 select-none"
                >
                  ...
                </span>
              );
            }

            const isPageActive = currentPage === page;
            return (
              <button
                key={`page-${page}`}
                onClick={() => setCurrentPage(page as number)}
                className={`w-9 h-9 flex items-center justify-center cursor-pointer rounded-xl text-[14px] font-medium transition-all duration-300 ${
                  isPageActive
                    ? "bg-[#374151] text-white shadow-md"
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                }`}
              >
                {/* نمایش عدد به فارسی */}
                {toPersianDigits(page)}
              </button>
            );
          })}
        </div>

        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(totalPages, prev + 1))
          }
          disabled={currentPage === totalPages}
          className="p-2 text-gray-400 hover:text-gray-700  disabled:opacity-20 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <FiChevronLeft
            size={22}
            className="text-gray-400 group-hover:text-gray-600 transition-transform"
          />
        </button>
      </div>
    </div>
  );
};

export default StyledPagination;
