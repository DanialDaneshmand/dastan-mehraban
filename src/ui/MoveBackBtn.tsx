"use client"

import useMoveBack from "@/hooks/useMoveBack";
import { FaArrowLeft } from "react-icons/fa6";

export default function MoveBackBtn() {
  const moveBack = useMoveBack();
  return (
    <button
      onClick={moveBack}
      className="flex items-center border border-gray-200 justify-center gap-x-1 bg-white rounded-md py-2 px-4 cursor-pointer"
    >
      <span>برگشت</span>
      <span>
        <FaArrowLeft />
      </span>
    </button>
  );
}
