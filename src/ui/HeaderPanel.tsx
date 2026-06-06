"use client";

import { toPersianNumbers } from "@/utils/toPersianNumber";
import {
  FaAppStoreIos,
  FaBars,
  FaCircle,
  FaRegBell,
  FaXmark,
} from "react-icons/fa6";
import { GoBell } from "react-icons/go";
import { IoMoonOutline, IoSettingsOutline } from "react-icons/io5";
import PersianDate from "./PersianDateTime";
import SearchContainer from "./SearchContainer";
import { useState } from "react";
import { IoIosArrowBack, IoIosArrowDown } from "react-icons/io";
import { AiOutlineLogout } from "react-icons/ai";
import { BsCardChecklist, BsPlayCircle } from "react-icons/bs";
import { TbArrowBackUp } from "react-icons/tb";
import { FiSettings } from "react-icons/fi";
import { usePathname } from "next/navigation";
import Link from "next/link";

const items = [
  {
    id: 1,
    label: "میز کار",
    icon: <FaRegBell />,
    href: "/aid-panel/work-desk",
    isActive: true,
  },
  {
    id: 2,
    label: "وظایف",
    icon: <BsCardChecklist />,
    href: "/aid-panel/functions",
  },
  {
    id: 3,
    label: "اعلانات",
    icon: <FaRegBell />,
    href: "/aid-panel/notifications",
  },
  {
    id: 4,
    label: "ویدیو های اموزشی",
    icon: <BsPlayCircle />,
    href: "/aid-panel/videos",
  },
  {
    id: 5,
    label: "بازخورد ها",
    icon: <TbArrowBackUp />,
    href: "/aid-panel/feedbacks",
  },
  {
    id: 6,
    label: "تنظیمات",
    icon: <FiSettings />,
    href: "/aid-panel/settings",
  },
];

export default function HeaderPanel() {
  const [isShow, setIsShow] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* desktap header */}
      <div className="hidden lg:block">
        <div className="p-5   bg-white flex justify-between items-center border-b border-gray-200">
          <div className="">
            {/* image and setting container */}
            <div className="flex items-center gap-x-5">
              <div className="rounded-full  overflow-hidden">
                <img
                  src="/profile/prof.webp"
                  alt=""
                  className="h-12 w-12 rounded-full object-cover object-center"
                />
              </div>
              <span className=" relative ">
                <span className=" bg-red-600 absolute rounded-full w-4 h-4 flex justify-center items-center text-[10px] text-white -right-1 -top-1">
                  {toPersianNumbers(2)}
                </span>
                <GoBell className="text-2xl" />
              </span>
              <span>
                <IoSettingsOutline className="text-2xl" />
              </span>
              <span>
                <IoMoonOutline className="text-2xl" />
              </span>
            </div>

            <div className="pt-4">
              <PersianDate />
            </div>
          </div>
          {/* serch Container */}
          <div className="w-100">
            <SearchContainer />
          </div>
          {/* logo container */}
          <div className="flex items-center">
            <span className="ml-3">
              <FaAppStoreIos className="text-4xl" />
            </span>
            <span className=" text-[#F0F2F5] font-medium">
              بنیاد دستان مهربان
            </span>
          </div>
        </div>
      </div>
      {/*mobile header  */}
      <div className="block lg:hidden">
        <div className="p-5   bg-white  border-b border-gray-200">
          <div className="flex w-full justify-between">
            <button onClick={() => setIsShow(true)} className=" cursor-pointer">
              <FaBars className="text-2xl" />
            </button>
            <div className="flex items-center gap-x-6">
              <span className=" relative ">
                <span className=" bg-red-600 absolute rounded-full w-4 h-4 flex justify-center items-center text-[10px] text-white -right-1 -top-1">
                  {toPersianNumbers(2)}
                </span>
                <GoBell className="text-2xl cursor-pointer" />
              </span>
              <span>
                <IoSettingsOutline className="text-2xl cursor-pointer" />
              </span>
              <span>
                <IoMoonOutline className="text-2xl cursor-pointer" />
              </span>
            </div>
          </div>
          <div className="w-full mt-8">
            <SearchContainer />
          </div>
          {/* links */}
          {isShow && (
            <div className="bg-[#3a3a3a] fixed z-50 top-0 left-0 w-full bottom-0 overflow-y-auto">
              {/* logo container */}
              <div className="flex items-center justify-between p-5">
                <div className="flex items-center">
                  <span className="ml-3">
                    <FaAppStoreIos className="text-4xl" />
                  </span>
                  <span className=" text-[#F0F2F5] font-medium">
                    بنیاد دستان مهربان
                  </span>
                </div>
                <button>
                  <FaXmark
                    className="text-2xl text-[#F0F2F5] cursor-pointer"
                    onClick={() => setIsShow(false)}
                  />
                </button>
              </div>
              {/*  top section */}
              <div className="w-full bg-[#4a4a4a]  relative p-5">
                <div className="  w-full flex justify-between items-center">
                  <div className="flex items-center gap-x-2">
                    <div className="rounded-full  overflow-hidden">
                      <img
                        src="/profile/prof.webp"
                        alt=""
                        className="h-16 w-16 rounded-full object-cover object-center"
                      />
                    </div>
                    <FaCircle className="text-green-600 absolute top-4 right-8 text-xs" />
                    <div className="   text-gray-300  flex flex-col justify-center">
                      <div className="justify-between items-center  flex">
                        <span className="font-bold">سینا توکلی</span>
                      </div>
                      <div>
                        <span className="text-sm">مددکار</span>
                      </div>
                    </div>
                  </div>
                  <span>
                    <IoIosArrowDown className="text-2xl text-[#F0F2F5]" />
                  </span>
                </div>
              </div>
              {/* links section */}
              <div className="py-5">
                <div className="px-5">
                  <p className="text-[#DBE6F2] py-5">سامانه دستان مهربان</p>
                  <hr className="text-[#616263]" />
                  <p className="text-[#DBE6F2] py-5">مدیریت پنل</p>
                </div>
                <ul>
                  {items.map((item) => (
                    <Link key={item.id} href={item.href} className="" onClick={()=>setIsShow(false)}>
                      <li
                        className={`flex text-[#F0F2F5] py-4 justify-between items-center px-5 ${pathname === item.href && "bg-[#4A4A4A]"} ${item.isActive && pathname === "/aid-panel/attract-client" && "bg-[#4A4A4A]"}`}
                      >
                        <span className="flex items-center justify-center">
                          <span
                            className={`${pathname === item.href && "text-[#F8AC3F]"} ${item.isActive && pathname === "/aid-panel/attract-client" && "text-[#F8AC3F]"} ml-1`}
                          >
                            {item.icon}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <span>
                          <IoIosArrowBack />
                        </span>
                      </li>
                    </Link>
                  ))}
                </ul>
                {/* logout section */}
                <div className="px-5 text-[#F0F2F5]">
                  <hr className="text-[#616263] mt-5" />
                  <button className="mt-5">
                    <span className="flex items-center justify-center">
                      <span className={`ml-1`}>
                        <AiOutlineLogout className="text-xl" />
                      </span>
                      <span>خروج از سیستم</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
