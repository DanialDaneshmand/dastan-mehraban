"use client";

import BreadCrumbs from "@/ui/BreadCrumbs";
import MoveBackBtn from "@/ui/MoveBackBtn";
import { toPersianNumbers } from "@/utils/toPersianNumber";
import { useEffect, useState } from "react";
import { FaCircle } from "react-icons/fa6";
import {
  HiOutlineBell,
  HiOutlineInformationCircle,
  HiOutlineClock,
  HiCheck,
  HiXMark,
  HiChevronRight,
  HiChevronLeft,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

type InformationCardProps = {
  item: {
    id: number;
    title: string;
    count: number;
    color: string;
    bgColor: string;
  };
};

type NeedToApprovalCardProps = {
  item: {
    id: number;
  };
};

type ListOfNeedToApprovalProps = {
  currentItems: { id: number; status: string }[];
};

const items = [
  {
    id: 1,
    title: "کل اعلانات",
    count: 31,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    id: 2,
    title: " اعلانات خوانده شده",
    count: 28,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    id: 3,
    title: "اعلانات خوانده نشده",
    count: 3,
    color: "text-amber-500",
    bgColor: "bg-amber-50",
  },
];

const requestItems = [
  { id: 1, status: "read" },
  { id: 2, status: "read" },
  { id: 3, status: "read" },
  { id: 4, status: "read" },
  { id: 5, status: "read" },
  { id: 6, status: "read" },
  { id: 7, status: "read" },
  { id: 8, status: "unread" },
  { id: 9, status: "unread" },
];

const incomingItems = [
  { id: 1, status: "read" },
  { id: 2, status: "read" },
  { id: 3, status: "read" },
  { id: 8, status: "unread" },
  { id: 9, status: "unread" },
];

export default function Page() {
  const [step, setStep] = useState(1);
  const [filter, setFilter] = useState("all");
  const [filtereditems, setFilteredItems] = useState<
    null | { id: number; status: string }[]
  >();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  // filter items
  useEffect(() => {
    switch (filter) {
      case "all": {
        return setFilteredItems(step === 1 ? incomingItems : requestItems);
      }
      case "read": {
        if (step === 2) {
          const updatedList = requestItems.filter(
            (item) => item.status === "read",
          );
          return setFilteredItems(updatedList);
        } else {
          const updatedList = incomingItems.filter(
            (item) => item.status === "read",
          );
          return setFilteredItems(updatedList);
        }
      }
      case "unread": {
        if (step === 2) {
          const updatedList = requestItems.filter(
            (item) => item.status === "unread",
          );
          return setFilteredItems(updatedList);
        } else {
          const updatedList = incomingItems.filter(
            (item) => item.status === "unread",
          );
          return setFilteredItems(updatedList);
        }
      }
      default: {
        return setFilteredItems(requestItems);
      }
    }
  }, [filter, step]);

  if (!filtereditems) return;
  const totalPages = Math.ceil(filtereditems.length / itemsPerPage);

  const currentItems = filtereditems.slice(currentPage - 1, itemsPerPage);

  return (
    <div className="py-6 px-4 md:px-8 dir-rtl">
      {/* header */}
      <div className="w-full flex justify-between items-center">
        <div>
          <p className="font-bold text-[#414A53] text-lg">اعلانات</p>
          <BreadCrumbs title="اعلانات" />
        </div>
        <MoveBackBtn />
      </div>
      {/* information cards */}
      <div className="grid  gap-y-4 md:gap-y-4  grid-cols-2 md:grid-cols-3 gap-x-4 my-6">
        {items.map((item) => (
          <InformationCard item={item} key={item.id} />
        ))}
      </div>
      {/* filter container */}
      {/* section one */}
      <div className="bg-gray-100 rounded-xl p-1 flex gap-1">
        <button
          onClick={() => setStep(1)}
          className={`flex items-center cursor-pointer transition-all duration-300 py-2.5 justify-center gap-x-2 w-full rounded-lg ${step === 1 ? "bg-white shadow-sm text-black" : "text-gray-500"}`}
        >
          <span className="w-5 h-5 flex items-center justify-center text-[10px] text-white bg-amber-600 rounded-full">
            ۱
          </span>
          <span className="font-medium text-sm">اطلاع رسانی</span>
          <HiOutlineInformationCircle className="text-xl opacity-60" />
        </button>
        <button
          onClick={() => setStep(2)}
          className={`flex items-center cursor-pointer transition-all duration-300 py-2.5 justify-center gap-x-2 w-full rounded-lg ${step === 2 ? "bg-white shadow-sm text-black" : "text-gray-500"}`}
        >
          <span className="w-5 h-5 flex items-center justify-center text-[10px] text-white bg-red-600 rounded-full">
            ۲
          </span>
          <span className="font-medium text-sm">نیاز به تایید</span>
          <HiOutlineInformationCircle className="text-xl opacity-60" />
        </button>
      </div>
      {/* section two */}
      <div className="bg-gray-100 rounded-xl p-1 flex mt-6 gap-1">
        {["all", "read", "unread"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex items-center cursor-pointer transition-all duration-300 py-2 justify-center gap-x-1 font-medium w-full rounded-lg text-sm ${filter === f ? "bg-white text-black shadow-sm" : "text-gray-500"}`}
          >
            {f === "all"
              ? "همه"
              : f === "read"
                ? `خوانده شده (۵)`
                : `خوانده نشده (۵)`}
          </button>
        ))}
      </div>
      {/* end of filter container */}
      {/* notification list section */}
      <div
        className={`${step === 2 && "bg-white rounded-2xl  border border-gray-100 shadow-sm"} py-6 mt-6`}
      >
        {step === 1 ? (
          <ListOfInforming currentItems={currentItems} />
        ) : (
          <ListOfNeedToApproval currentItems={currentItems} />
        )}
        {/* pagination */}
        <div className="flex px-4 items-center justify-between mt-10 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-1" dir="ltr">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="p-1.5 text-gray-400 hover:text-gray-800 disabled:opacity-20 transition-all cursor-pointer"
            >
              <HiChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-1.5 mx-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all cursor-pointer
                    ${
                      currentPage === i + 1
                        ? "bg-[#323232] text-white shadow-lg"
                        : "text-gray-400 hover:bg-gray-100"
                    }`}
                >
                  {toPersianNumbers(i + 1)}
                </button>
              ))}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="p-1.5 text-gray-400 hover:text-gray-800 disabled:opacity-20 transition-all cursor-pointer"
            >
              <HiChevronRight size={20} />
            </button>
          </div>
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1.5 text-gray-500 cursor-pointer hover:bg-gray-50 transition-all">
            <span className="text-[10px] text-gray-400">▼</span>
            <span className="text-xs">{toPersianNumbers(10)} ردیف</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InformationCard({ item }: InformationCardProps) {
  return (
    <div className="bg-white  rounded-xl py-6 px-5 border border-gray-50 shadow-sm">
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-xl ${item.bgColor}`}>
          <HiOutlineBell className={`text-2xl ${item.color}`} />
        </div>
        <HiOutlineInformationCircle className="text-xl text-gray-300 cursor-pointer hover:text-gray-500 transition-colors" />
      </div>
      <div className="flex justify-between mt-8 items-center">
        <span className="text-gray-600 font-medium text-sm">{item.title}</span>
        <span className={`${item.color} font-bold text-2xl`}>
          {toPersianNumbers(item.count)}
        </span>
      </div>
    </div>
  );
}

function NeedToApprovalCard({ item }: NeedToApprovalCardProps) {
  return (
    <div className="border border-gray-200 shadow-sm rounded-2xl p-4 flex items-stretch justify-between bg-white hover:border-blue-200 transition-all group">
      <div className="flex items-start gap-x-5">
        <div className="hidden sm:block bg-blue-50 p-3 rounded-xl">
          <HiOutlineClock className="text-2xl text-blue-600" />
        </div>

        <div className="space-y-4">
          <div className="flex flex-col items-start">
            <p className="font-bold text-gray-800">درخواست کمک هزینه درمانی</p>
            <span className="bg-amber-100 text-amber-700 mt-1.5 rounded-lg py-0.5 px-2.5 text-[10px] font-bold">
              جدید
            </span>
          </div>

          <div className="text-sm space-y-1">
            <p className="text-gray-400 text-xs mb-2">
              مددجو درخواست کمک هزینه برای هزینه‌های درمانی ارسال کرده است
            </p>
            <div className="block sm:hidden">
              <div className="flex  gap-x-1 items-center">
              <span className="text-gray-400"> نام مددجو :</span>
              <span className="font-bold text-gray-700">علی رضایی</span>
            </div>
            </div>
            <div className="flex gap-x-1 items-center">
              <span className="text-gray-400">نوع درخواست :</span>
              <span className="font-bold text-gray-700">کمک هزینه درمانی</span>
            </div>
            
            <div className="flex gap-x-1 items-center">
              <span className="text-gray-400">مبلغ :</span>
              <span className="font-bold text-gray-700 tracking-tight">
                {toPersianNumbers("5,000,000")} تومان
              </span>
            </div>
          </div>

          <div className="flex gap-x-3 pt-2">
            <button className="bg-green-500 hover:bg-green-600 cursor-pointer text-xs text-white rounded-lg py-2 px-5 flex items-center gap-x-1.5 transition-all shadow-sm shadow-green-100">
              <span>تأیید</span>
              <HiCheck className="text-lg" />
            </button>
            <button className="border border-red-500 hover:bg-red-50 cursor-pointer text-xs font-bold text-red-500 rounded-lg py-2 px-5 flex items-center gap-x-1.5 transition-all">
              <span>رد کردن</span>
              <HiXMark className="text-lg" />
            </button>
          </div>
        </div>
      </div>

      <div className="hidden sm:block">
        <div className="flex items-center h-full">
        <div className="text-sm flex  ">
          <span className="text-gray-400 text-xs mb-1">مددجو:</span>
          <span className="font-bold text-gray-700">علی رضایی</span>
        </div>
      </div>
      </div>

      <div className="flex flex-col items-end justify-between">
        <HiXMark
          className="text-gray-300 hover:text-red-500 cursor-pointer transition-colors"
          size={20}
        />
        <span className="text-gray-400 text-[11px] font-medium">
          {toPersianNumbers(30)} دقیقه پیش
        </span>
      </div>
    </div>
  );
}

function ListOfNeedToApproval({ currentItems }: ListOfNeedToApprovalProps) {
  return (
    <div className=" p-4">
      <div className="flex items-start gap-x-2 mb-8 ">
        <HiOutlineClock className="text-2xl text-blue-600" />
        <div>
          <p className="font-bold text-gray-800">درخواست های نیاز به تایید</p>
          <p className="text-xs text-gray-400 mt-1">
            {toPersianNumbers(requestItems.length)} درخواست در انتظار بررسی
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {currentItems.map((item) => (
          <NeedToApprovalCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function ListOfInforming({ currentItems }: ListOfNeedToApprovalProps) {
  return (
    <>
      <div className="space-y-4">
        {currentItems.map((item) => (
          <InformingCard key={item.id } item={item} />
        ))}
      </div>
    </>
  );
}

function InformingCard({ item }: NeedToApprovalCardProps) {
  return (
    <div className="grid grid-cols-12 bg-white p-3 rounded-lg">
      <div className="col-span-2 sm:col-span-1 flex  justify-start items-center">
        <div className="bg-green-50 p-2 rounded-xl">
          <HiOutlineCheckCircle className="text-3xl text-green-600" />
        </div>
      </div>
      <div className="col-span-10 sm:col-span-11">
        <div className=" border-b border-gray-300 w-full pb-2">
          <span className="flex items-center gap-x-2">
            <span className="text-sm font-medium">ورود موفق به سیستم </span>
            <div className="bg-green-100 font-medium text-green-700 mt-1.5 rounded-lg py-0.5 px-2.5 text-[10px] ">
              سیستم
            </div>
            <div className="flex items-center">
              <FaCircle fontSize={10} />
            </div>
          </span>
          <span className="text-xs text-gray-500">
            شما با موفقیت وارد سیستم شدید .
          </span>
        </div>
        <div className="py-2">
          <div className="flex items-center justify-between">
            <div className="text-gray-500 text-sm flex items-center gap-x-1">
              <p> 5 دقیقه پیش </p>
              <p> - </p>
              <p>تاریخ</p>
            </div>
            <span className="text-gray-700 text-sm font-medium">
              مشاهده جزییات{" "}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
