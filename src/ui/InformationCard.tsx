import { toPersianNumbers } from "@/utils/toPersianNumber";
import { BsExclamationCircle } from "react-icons/bs";
import { FiUsers } from "react-icons/fi";
import { IoMdArrowDropup } from "react-icons/io";

interface InformationCardProps {
  item: {
    id: number;
    color: string;
    bgColor: string;
    title: string;
    count: string;
  };
}

export default function InformationCard({ item }: InformationCardProps) {
  return (
    <div className="p-4 bg-white rounded-xl flex flex-col justify-between">
      <div className="flex justify-between w-full items-center">
        <div
          className={`${item.bgColor} rounded-xl  h-12 w-12 flex items-center justify-center`}
        >
          <FiUsers className={`text-2xl ${item.color}`} />
        </div>
        <span>
          <BsExclamationCircle className="text-xl text-[#697480]" />
        </span>
      </div>
      <p className="my-3 font-bold text-[#414A53] ">{item.title}</p>
      <div className="flex justify-between">
        <span className={`font-medium ${item.color}`}>{item.count}</span>
        <span className="flex items-center font-medium text-[#414A53]">
          <span>رشد</span>
          <span className="flex items-center">
            <IoMdArrowDropup className="text-green-600" />
            {`${toPersianNumbers(8)}.${toPersianNumbers(2)}`}%
          </span>
        </span>
      </div>
    </div>
  );
}
