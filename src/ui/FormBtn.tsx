import { Spinner } from "@/components/ui/spinner";
import { IconType } from "react-icons";

type FormBtnProps = {
  btnTitle: string;
  Icon?: IconType;
  isLoading?: boolean;
};

export default function FormBtn({ btnTitle, Icon, isLoading }: FormBtnProps) {
  return (
    <button
      disabled={isLoading}
      className=" cursor-pointer bg-[#F8AC3F] w-full py-2 items-center rounded-lg my-2 font-bold flex justify-center gap-x-2"
    >
      <span>{btnTitle}</span>
      {Icon && (
        <span>
          <Icon className="text-2xl" />
        </span>
      )}
      {isLoading && (
        <span>
          <Spinner />
        </span>
      )}
    </button>
  );
}
