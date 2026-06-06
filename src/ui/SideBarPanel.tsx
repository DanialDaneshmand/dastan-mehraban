"use client";

import Link from "next/link";
import { FaCircle, FaRegBell } from "react-icons/fa6";
import { IoIosArrowBack, IoIosArrowDown } from "react-icons/io";
import { usePathname } from "next/navigation";
import { AiOutlineLogout } from "react-icons/ai";
import React from "react";

interface SidebarPanelProps {
  items: {
    id: number;
    label: string;
    icon:React.ReactNode;
    href: string;
    isActive?: boolean;
  }[];
}

export default function SidebarPanel({ items }: SidebarPanelProps) {
  const pathname = usePathname();

  return (
    <div className=" bg-[#3a3a3a] mb-8 rounded-e-xl overflow-hidden h-[1000px]">
      {/* side bar top section */}
      <div className="w-full bg-[#4a4a4a] grid grid-cols-12 relative p-5">
        <div className=" col-span-4 flex  items-center">
          <div className="rounded-full  overflow-hidden">
            <img
              src="/profile/prof.webp"
              alt=""
              className="h-16 w-16 rounded-full object-cover object-center"
            />
          </div>
          <FaCircle className="text-green-600 absolute top-4 right-8 text-xs" />
        </div>
        <div className=" col-span-8 px-3 text-gray-300  flex flex-col justify-center">
          <div className="justify-between items-center  flex">
            <span className="font-bold">سینا توکلی</span>
            <span>
              <IoIosArrowDown className="text-2xl" />
            </span>
          </div>
          <div>
            <span className="text-sm">انلاین</span>
          </div>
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
            <Link key={item.id} href={item.href} className="">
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
  );
}
