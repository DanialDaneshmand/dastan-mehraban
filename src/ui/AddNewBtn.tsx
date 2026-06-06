import Link from "next/link";
import { GoPlus } from "react-icons/go";

type AddNewBtnProps = {
  title: string;
  href?: string ;
  onClick?: () => void ;
};

export default function AddNewBtn({ title, href, onClick }: AddNewBtnProps) {
  return href ? (
    <Link href={href}>
      <button className="flex w-full justify-center items-center gap-x-1 bg-[#F8AC3F] px-5 cursor-pointer py-2 rounded-lg font-medium">
        <span>{title}</span>
        <span>
          <GoPlus className="text-xl" />
        </span>
      </button>
    </Link>
  ) : (
    <button
      onClick={onClick}
      className="flex w-full justify-center items-center gap-x-1 bg-[#F8AC3F] px-5 cursor-pointer py-2 rounded-lg font-medium"
    >
      <span>{title}</span>
      <span>
        <GoPlus className="text-xl" />
      </span>
    </button>
  );
}
