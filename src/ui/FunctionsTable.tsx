// import React, { useEffect, useRef, useState } from "react";
// import { HiEllipsisVertical } from "react-icons/hi2";
// import { BsFillPencilFill } from "react-icons/bs";
// import { FiTrash2 } from "react-icons/fi";
// import StyledPagination from "./Pagination";

// type TableItem = {
//   id: number;
//   title: string;
//   registerDate: string;
//   user: string;
//   doctor: string;
//   status: string;
//   mainAction: string;
//   price: string;
// };

// type MoreItem = {
//   id: number;
//   title: string;
//   Icon: React.ReactNode;
//   danger?: boolean;
// };

// type Props = {
//   paginatedData: TableItem[];
//   currentPage: number;
//   totalPages: number;
//   setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
//   moreItems: MoreItem[];
//   handleOptionsClick: (id: number) => void;
// };

// export default function FunctionsTable({
//   paginatedData,
//   currentPage,
//   totalPages,
//   setCurrentPage,
//   moreItems,
//   handleOptionsClick,
// }: Props) {
//   const [openMenuId, setOpenMenuId] = useState<number | null>(null);
//   const menuRef = useRef<HTMLDivElement | null>(null);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
//         setOpenMenuId(null);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div className="w-full rounded-2xl bg-[#F6F7FB] p-4">
//       <div className="overflow-x-auto">
//         <table className="w-full border-separate border-spacing-y-3">
//           <thead>
//             <tr className="text-[13px] font-medium text-[#9CA3AF]">
//               <th className="px-3 pb-2 text-right whitespace-nowrap">
//                 عنوان وظیفه
//               </th>
//               <th className="px-3 pb-2 text-right whitespace-nowrap">
//                 تاریخ ثبت
//               </th>
//               <th className="px-3 pb-2 text-right whitespace-nowrap">مددجو</th>
//               <th className="px-3 pb-2 text-right whitespace-nowrap">مددکار</th>
//               <th className="px-3 pb-2 text-right whitespace-nowrap">وضعیت</th>
//               <th className="px-3 pb-2 text-right whitespace-nowrap">
//                 اقدام اصلی
//               </th>
//               <th className="px-3 pb-2 text-right whitespace-nowrap">
//                 برآورد قیمت
//               </th>
//               <th className="px-3 pb-2 text-center whitespace-nowrap">
//                 تنظیمات
//               </th>
//             </tr>
//           </thead>

//           <tbody>
//             {paginatedData.map((item) => (
//               <tr
//                 key={item.id}
//                 className="bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)]"
//               >
//                 <td className="px-3 py-4 rounded-r-2xl">
//                   <div className="flex items-center gap-3 whitespace-nowrap">
//                     <input
//                       type="checkbox"
//                       className="h-4 w-4 rounded border-gray-300 accent-gray-500"
//                     />
//                     <span className="text-[14px] font-medium text-[#374151]">
//                       {item.title}
//                     </span>
//                   </div>
//                 </td>

//                 <td className="px-3 py-4 text-[13px] text-[#6B7280] whitespace-nowrap">
//                   {item.registerDate}
//                 </td>

//                 <td className="px-3 py-4 text-[14px] text-[#374151] whitespace-nowrap">
//                   {item.user}
//                 </td>

//                 <td className="px-3 py-4 text-[14px] text-[#374151] whitespace-nowrap">
//                   {item.doctor}
//                 </td>

//                 <td className="px-3 py-4 whitespace-nowrap">
//                   <span className="inline-flex min-w-[78px] items-center justify-center rounded-full bg-[#F3F4F6] px-3 py-1 text-[12px] font-medium text-[#4B5563]">
//                     {item.status}
//                   </span>
//                 </td>

//                 <td className="px-3 py-4 text-[14px] text-[#374151] whitespace-nowrap">
//                   {item.mainAction}
//                 </td>

//                 <td className="px-3 py-4 text-[14px] text-[#374151] whitespace-nowrap">
//                   {item.price}
//                 </td>

//                 <td className="px-3 py-4 rounded-l-2xl relative">
//                   <div className="flex items-center justify-start gap-2">
//                     <button
//                       onClick={() =>
//                         setOpenMenuId(openMenuId === item.id ? null : item.id)
//                       }
//                       className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3F4F6] text-[#8A8F98] transition hover:bg-[#E5E7EB]"
//                       title="بیشتر"
//                     >
//                       <HiEllipsisVertical className="h-4 w-4" />
//                     </button>

//                     <button
//                       className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF3] text-[#22C55E] transition hover:bg-[#DCFCE7]"
//                       title="ویرایش"
//                     >
//                       <BsFillPencilFill className="h-[14] w-[14]" />
//                     </button>

//                     <button
//                       className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#EF4444] transition hover:bg-[#FEE2E2]"
//                       title="حذف"
//                     >
//                       <FiTrash2 className="h-[14] w-[14]" />
//                     </button>

//                     {openMenuId === item.id && (
//                       <div
//                         ref={menuRef}
//                         className="absolute right-0 top-11 z-30 w-[176] overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_8px_25px_rgba(15,23,42,0.12)]"
//                       >
//                         {moreItems.map((opt) => (
//                           <button
//                             key={opt.id}
//                             onClick={() => handleOptionsClick(opt.id)}
//                             className={`flex w-full items-center gap-2 px-3 py-2 text-right text-[13px] transition hover:bg-gray-50 ${
//                               opt.danger ? "text-red-600" : "text-gray-700"
//                             }`}
//                           >
//                             <span className="shrink-0">{opt.Icon}</span>
//                             <span className="whitespace-nowrap">
//                               {opt.title}
//                             </span>
//                           </button>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* pagination */}
//       <StyledPagination
//         currentPage={currentPage}
//         setCurrentPage={setCurrentPage}
//         totalPages={totalPages}
//       />
//     </div>
//   );
// }

// // src/components/ui/DataTable.tsx
"use client";

import React, { useState, useMemo, Dispatch, SetStateAction } from "react";
import { FiClock, FiEdit2, FiFileText, FiTrash2 } from "react-icons/fi";

import StyledPagination from "./Pagination";
import { HiEllipsisVertical, HiOutlineCalendarDays } from "react-icons/hi2";
import { BsFillPencilFill } from "react-icons/bs";
import { FaUser } from "react-icons/fa6";
import useOutsideClick from "@/hooks/useOutsideClick";
import { MdOutlineDelete } from "react-icons/md";
import { HiChevronLeft, HiOutlineUser } from "react-icons/hi";

// تعریف تایپ برای ستون‌های جدول
interface Column<T> {
  key: keyof T | string;
  title: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  id: number | null;
  setId: Dispatch<SetStateAction<number | null>>;
  setModalName: Dispatch<SetStateAction<string | null>>;
  data: T[];
  columns: Column<T>[];
  pageSize?: number;
  searchable?: boolean;
  searchPlaceholder?: string;
  className?: string;
}

const moreItems = [
  {
    id: 1,
    title: "جزئیات وظیفه",
    Icon: <FiFileText size={14} />,
  },
  {
    id: 2,
    title: "ویرایش اطلاعات",
    Icon: <FiEdit2 size={14} />,
  },
  {
    id: 3,
    title: "ثبت اثر انگشت",
    Icon: <FiClock size={14} />,
  },
  {
    id: 4,
    title: "ثبت  اقلام",
    Icon: <FiClock size={14} />,
  },
  {
    id: 5,
    title: "تبدیل به انجام شده ها",
    Icon: <FiClock size={14} />,
  },
  {
    id: 6,
    title: "حذف وظیفه",
    Icon: <MdOutlineDelete size={14} />,
    danger: true,
  },
];

export default function FunctionsTable<T extends Record<string, any>>({
  id,
  setId,
  setModalName,
  data,
  columns,
  // pageSize = 10,
  searchable = true,
  searchPlaceholder = "جستجو...",
  className = "",
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);
  const [pageSize, setPageSize] = useState(6);

  const ref = useOutsideClick<HTMLDivElement>(() => setId(null));

  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    return data.filter((item) => {
      return Object.values(item).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase()),
      );
    });
  }, [data, searchTerm]);

  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const totalPages = Math.ceil(sortedData.length / pageSize);

  const handleOptionsClick = (id: number) => {
    setId(null);

    switch (id) {
      case 1:
        return setModalName("client-detail");
      case 2:
        return setModalName("show-folder");
      case 3:
        return setModalName("edit-info");
      case 4:
        return setModalName("register-item");
      default:
        return null;
    }
  };

  return (
    <>
      {/* desktop table */}
      <div className="w-full hidden sm:block rounded-2xl bg-[#F6F7FB] p-4">
        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-[13px] font-medium text-gray-500">
                <th className="px-3 pb-2 text-center whitespace-nowrap">
                  عنوان وظیفه
                </th>
                <th className="px-3 pb-2 text-center whitespace-nowrap">
                  تاریخ ثبت
                </th>
                <th className="px-3 pb-2 text-center whitespace-nowrap">
                  مددجو
                </th>
                <th className="px-3 pb-2 text-center whitespace-nowrap">
                  مددکار
                </th>
                <th className="px-3 pb-2 text-center whitespace-nowrap">
                  وضعیت
                </th>
                <th className="px-3 pb-2 text-center whitespace-nowrap">
                  اقدام اصلی
                </th>
                <th className="px-3 pb-2 text-center whitespace-nowrap">
                  برآورد قیمت
                </th>
                <th className="px-3 pb-2 text-center whitespace-nowrap">
                  تنظیمات
                </th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.map((item) => (
                <tr
                  key={item.id}
                  className="bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)]"
                >
                  <td className="px-3 py-4 rounded-r-2xl">
                    <div className="flex items-center gap-3 whitespace-nowrap">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 accent-gray-500"
                        disabled
                      />
                      <span className="text-[14px] font-medium text-[#374151]">
                        {item.title}
                      </span>
                    </div>
                  </td>

                  <td className="px-3 py-4 text-[13px] text-[#6B7280] whitespace-nowrap">
                    {item.registerDate}
                  </td>

                  <td className="px-3 py-4 text-[14px] text-[#374151] whitespace-nowrap">
                    {item.user}
                  </td>

                  <td className="px-3 py-4 text-[14px] text-[#374151] whitespace-nowrap">
                    {item.doctor}
                  </td>

                  <td className="px-3 py-4 whitespace-nowrap">
                    <span className="inline-flex min-w-[78px] items-center justify-center rounded-full bg-[#F3F4F6] px-3 py-1 text-[12px] font-medium text-[#4B5563]">
                      {item.status}
                    </span>
                  </td>

                  <td className="px-3 py-4 text-[14px] text-[#374151] whitespace-nowrap">
                    {item.mainAction}
                  </td>

                  <td className="px-3 py-4 text-[14px] text-[#374151] whitespace-nowrap">
                    {item.price}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex  items-center gap-3 justify-end">
                      <div className=" relative">
                        <button
                          onClick={() => setId(id === item.id ? null : item.id)}
                          className="w-9 h-9 flex items-center justify-center bg-[#FFF7ED] text-[#F97316] rounded-xl hover:bg-[#FFEDD5] transition-all duration-200 cursor-pointer"
                          title="بیشتر"
                        >
                          <HiEllipsisVertical className="w-5 h-5" />
                        </button>
                        {/* more option container */}
                        {id === item.id && (
                          <div
                            ref={ref}
                            className=" absolute z-30 bg-gray-100 shadow-sm  overflow-hidden  w-[150px] border border-gray-300 rounded-md"
                          >
                            {moreItems.map((item) => (
                              <div
                                key={item.id}
                                className={`${item.id === 6 && "bg-red-100"} p-2`}
                              >
                                <button
                                  className="flex items-center gap-x-2 text-xs font-medium cursor-pointer"
                                  onClick={() => handleOptionsClick(item.id)}
                                >
                                  <span
                                    className={`${item.id === 6 && "text-red-600"}`}
                                  >
                                    {item.Icon}
                                  </span>
                                  <span>{item.title}</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        {/* end of more option container */}
                      </div>

                      <button
                        className="w-9 h-9 flex items-center justify-center bg-[#EFF6FF] text-[#3B82F6] rounded-xl hover:bg-[#DBEAFE] transition-all duration-200 cursor-pointer"
                        title="ویرایش"
                      >
                        <BsFillPencilFill className="w-[18px] h-[18px] stroke-[2.5]" />
                      </button>

                      <button
                        className="w-9 h-9 flex items-center justify-center bg-[#FEF2F2] text-[#EF4444] rounded-xl hover:bg-[#FEE2E2] transition-all duration-200 cursor-pointer"
                        title="حذف"
                      >
                        <FiTrash2 className="w-[18px] h-[18px] stroke-[2.5]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* pagination */}
        <StyledPagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>
      {/* end of desktop table */}
      {/* mobile table */}
      <div className="block sm:hidden">
        <div className="  bg-white rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-xl font-medium">وظایف</p>
            <button className="flex items-center ">
              <span>بیشتر</span>
              <HiChevronLeft className="text-xl" />
            </button>
          </div>
          <div>
            {paginatedData.map((item ,index) => (
              <div key={index} className="border border-gray-300 rounded-xl p-4 my-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-x-2">
                    <input
                      type="checkbox"
                      className=" rounded border-gray-300 accent-gray-500"
                      disabled
                    />
                    <span className=" font-medium">
                      تحویل سبد کالای ماه رمضان
                    </span>
                  </span>
                  <span className="py-1 px-2 rounded-md font-medium bg-amber-100 text-amber-600 text-xs">
                    در انتظار
                  </span>
                </div>
                <div className="my-1">
                  <p className="text-sm text-gray-500">تحویل سبد کالا</p>
                </div>
                <div className="my-1 flex items-center gap-x-1 text-sm text-gray-500">
                  <span>
                    <HiOutlineUser />
                  </span>
                  <span>علی رضایی</span>
                </div>
                <div className="my-1 flex items-center gap-x-1 text-sm text-gray-500">
                  <span>
                    <HiOutlineCalendarDays />
                  </span>
                  <span>تاریخ</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="py-1 px-3 text-xs bg-red-200 text-red-600  rounded-md font-medium">
                    بالا
                  </span>
                  <button className="flex items-center text-sm ">
                    <span>بیشتر</span>
                    <HiChevronLeft className="" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* pagination */}
        <StyledPagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>
      {/*end of mobile table */}
    </>
  );
}
