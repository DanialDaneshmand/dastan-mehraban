import { GoPlus } from "react-icons/go";

type AddNewButtonProps = {
  title: string;
  onClick: () => void;
  className?:string
};

export default function AddNewButton({ title, onClick,className }:AddNewButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full justify-center items-center gap-x-1 bg-[#F8AC3F] px-5 cursor-pointer py-2 rounded-lg font-medium ${className}`}
    >
      <span> {title}</span>
      <span>
        <GoPlus className="text-xl" />
      </span>
    </button>
  );
}
