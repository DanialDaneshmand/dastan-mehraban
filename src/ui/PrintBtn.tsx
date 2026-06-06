import { FiPrinter } from "react-icons/fi";

type PrintBtnProps = {
  handlePrint: () => void;
};

export default function PrintBtn({ handlePrint }: PrintBtnProps) {
  return (
    <button
      onClick={handlePrint}
      className="flex w-full font-medium items-center gap-x-2 cursor-pointer text-[#09090B] bg-white py-[8] px-5 rounded-lg "
    >
      <span>خروجی</span>
      <span>
        <FiPrinter />
      </span>
    </button>
  );
}
