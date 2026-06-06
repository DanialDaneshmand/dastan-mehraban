// src/components/ui/DataTable.tsx
"use client";

import React, {
  useState,
  useMemo,
  Dispatch,
  SetStateAction,
  useEffect,
  forwardRef,
  ReactElement,
} from "react";
import { FiTrash2 } from "react-icons/fi";

import StyledPagination from "./Pagination";
import { HiEllipsisVertical } from "react-icons/hi2";
import { FaUser } from "react-icons/fa6";
import useOutsideClick from "@/hooks/useOutsideClick";
import { AiOutlineCheckCircle, AiOutlineEdit } from "react-icons/ai";
import { LuPencilLine } from "react-icons/lu";

// ۱. تعریف دقیق ستون‌ها
interface Column<T> {
  key: keyof T | string;
  title: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

// ۲. تعریف ورودی‌های جدول (Generic)
interface DataTableProps<T> {
  setModalName: (name: string | null) => void;
  // setModalName: Dispatch<SetStateAction<string | null>>;
  data: T[];
  columns: Column<T>[];
  tableHeaderItems: { id: number; title: string }[];
  className?: string;
}
// تعریف تایپ برای ستون‌های جدول
// interface Column<T> {
//   key: keyof T | string;
//   title: string;
//   render?: (item: T) => React.ReactNode;
//   sortable?: boolean;
// }

// interface DataTableProps<T> {
//   setModalName: Dispatch<SetStateAction<string | null>>;
//   data: T[];
//   columns: Column<T>[];
//   tableHeaderItems: { id: number; title: string }[];
//   className?: string;
// }

const moreItems = [
  { id: 1, title: "جزییات مددجو", Icon: <FaUser /> },
  { id: 2, title: "مشاهده پرونده کامل ", Icon: <FaUser /> },
  { id: 3, title: "ویرایش اطلاعات", Icon: <FaUser /> },
  { id: 4, title: "حذف مددجو", Icon: <FaUser /> },
];

const DataTableInner = <T extends Record<string, any>>(
  props: DataTableProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) => {
  const {
    data,
    columns,
    tableHeaderItems,
    className = "",
    setModalName,
  } = props;
  const [currentPage, setCurrentPage] = useState(1);
  const [id, setId] = useState<number | null>(null);

  const [pageSize, setPageSize] = useState(6);

  const menuRef = useOutsideClick<HTMLDivElement>(() => setId(0));

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return data.slice(startIndex, startIndex + pageSize);
  }, [currentPage, pageSize]);

  const totalPages = Math.ceil(data.length / pageSize);

  const handleOptionsClick = (id: number) => {
    setId(null);

    switch (id) {
      case 1:
        return setModalName("client-detail");
      case 2:
        return setModalName("show-folder");
      case 3:
        return setModalName("edit-info");
      default:
        return null;
    }
  };

  return (
    <div
      className={`w-full bg-white rounded-xl  border px-5 border-gray-200 ${className}`}
    >
      {/* table */}
      <div ref={ref} className="w-full overflow-x-auto ">
        <table className="w-full  ">
          {/*  table header*/}
          <thead>
            <tr className="">
              {tableHeaderItems.map((item) => (
                <th
                  key={item.id}
                  className={`py-4  text-sm font-semibold ${item.id !== 1 ? "text-center" : "text-right"}`}
                >
                  <div className={`gap-1 `}>{item.title}</div>
                </th>
              ))}
            </tr>
          </thead>
          {/* table body */}
          <tbody className="divide-y divide-gray-200">
            {paginatedData.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                {Object.entries(item).map(([key, value], index) => (
                  <td className=" py-4" key={index}>
                    <div
                      className={`text-sm text-gray-900 ${key === "id" ? "w-12" : "w-26"}  text-center`}
                    >
                      {value}
                    </div>
                  </td>
                ))}
                <td className="px-6 py-4 flex items-center gap-x-1">
                  <span>
                    <AiOutlineCheckCircle className="text-xl" />
                  </span>
                  <span>فعال</span>
                </td>
                <td className="px-6 py-4 print:hidden">
                  <div className="flex  items-center gap-3 justify-end">
                    <div className=" relative">
                      {id ? (
                        <div className="w-9 h-9 flex items-center justify-center bg-[#FFF7ED] text-[#F97316] rounded-xl hover:bg-[#FFEDD5] transition-all duration-200 cursor-pointer">
                          <HiEllipsisVertical className="w-5 h-5" />
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setId(item.id);
                          }}
                          className="w-9 h-9 flex items-center justify-center bg-[#FFF7ED] text-[#F97316] rounded-xl hover:bg-[#FFEDD5] transition-all duration-200 cursor-pointer"
                          title="بیشتر"
                        >
                          <HiEllipsisVertical className="w-5 h-5" />
                        </button>
                      )}
                      {/* more option container */}
                      {id === item.id && (
                        <div
                          ref={menuRef}
                          className=" absolute  z-50 bg-gray-100 shadow-sm  overflow-hidden  w-[150px] border border-gray-300 rounded-md"
                        >
                          {moreItems.map((moreItem) => (
                            <div
                              key={moreItem.id}
                              className={`${moreItem.id === 4 && "bg-red-100"} p-2`}
                            >
                              <button
                                className="flex items-center gap-x-2 text-xs font-medium cursor-pointer"
                                onClick={() => handleOptionsClick(item.id)}
                              >
                                <span
                                  className={`${moreItem.id === 4 && "text-red-600"}`}
                                >
                                  {moreItem.Icon}
                                </span>
                                <span>{moreItem.title}</span>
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
                      <LuPencilLine />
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

      {/* Pagination Section */}
      <StyledPagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
      {/* list size */}

      {/* <div className="text-sm text-gray-600 hidden sm:block">
        نمایش ۱ تا {paginatedData.length} از {sortedData.length} مورد
      </div> */}
    </div>
  );
};

export const DataTable = forwardRef(DataTableInner) as <
  T extends Record<string, any>,
>(
  props: DataTableProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => ReactElement;
