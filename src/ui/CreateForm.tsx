import useMoveBack from "@/hooks/useMoveBack";
import { CreateFormProps } from "@/types/aidPanelFormTypes";
import { FaArrowRightLong } from "react-icons/fa6";

export default function CreateForm({
  onSubmit,
  children,
  title,
  isBack,
}: CreateFormProps) {
  const moveBack = useMoveBack();
  return (
    <div className=" flex flex-col items-center">
      {isBack ? (
        <div className="w-full flex justify-between">
          <p>
            <button
              onClick={moveBack}
              className="text-[#414A53] cursor-pointer"
            >
              <FaArrowRightLong />
            </button>
          </p>
          <p className="text-[#414A53] font-bold text-lg">{title}</p>
          <p></p>
        </div>
      ) : (
        <p className="text-[#414A53] font-bold text-lg">{title}</p>
      )}
      <form onSubmit={onSubmit} className="w-full">
        {children}
      </form>
    </div>
  );
}
