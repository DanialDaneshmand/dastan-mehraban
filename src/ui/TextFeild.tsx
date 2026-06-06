import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import { IconType } from "react-icons";
import { FaRegEyeSlash } from "react-icons/fa6";
import { HiOutlineEye } from "react-icons/hi";

type TextFieldProps<T extends FieldValues> = {
  label: string;
  name: Path<T>;
  dir?: "rtl" | "ltr";
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  type?: string;
  placeholder: string;
  Icon: IconType;
  isPassword?: boolean;
};

export default function TextField<T extends FieldValues>({
  label,
  name,
  dir = "rtl",
  register,
  errors,
  type = "text",
  placeholder,
  Icon,
  isPassword,
}: TextFieldProps<T>) {
  const error = errors[name];
  const [typeValue, setTypeValue] = useState(isPassword ? "password" : "text");
  const [isShow, setIsShow] = useState(false);

  const handleChangeType = () => {
    setTypeValue((v) => (v === "text" ? "password" : "text"));
    setIsShow((prevState) => !prevState);
  };

  return (
    <div className="flex flex-col my-4 w-full">
      <label className="mb-2 text-[#414A53]" htmlFor={name}>
        {label}
      </label>
      <div className="flex items-center relative">
        <span>
          <Icon className=" absolute right-2 text-2xl bottom-2 text-[#71717A]" />
        </span>
        <input
          id={name}
          type={typeValue}
          dir={dir}
          // className="bg-white border outline-0 rounded-lg  p-2 w-full pr-10 border-gray-200"
          className={cn(
            "file:text-foreground  placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30  h-9 w-full min-w-0 rounded-md border border-gray-200 bg-transparent px-8 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
            "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
            // className
          )}
          {...register(name)}
          placeholder={placeholder}
        />
        {isPassword && (
          <span>
            {isShow ? (
              <HiOutlineEye
                onClick={handleChangeType}
                className=" absolute left-2 text-2xl bottom-2 text-[#71717A] cursor-pointer"
              />
            ) : (
              <FaRegEyeSlash
                onClick={handleChangeType}
                className=" absolute left-2 text-2xl bottom-2 text-[#71717A] cursor-pointer"
              />
            )}
          </span>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1">{error.message?.toString()}</p>
      )}
    </div>
  );
}
