import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import { IconType } from "react-icons";

type TextFieldProps<T extends FieldValues> = {
  label: string;
  name: Path<T>;
  dir?: "rtl" | "ltr";
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  type?: string;
  placeholder?: string;
  Icon?: React.ReactNode;
  isRequire?: boolean;
};

export default function RHFTextField<T extends FieldValues>({
  label,
  name,
  dir = "rtl",
  register,
  errors,
  type = "text",
  placeholder,
  Icon,
  isRequire,
}: TextFieldProps<T>) {
  const error = errors[name];
  const [isShow, setIsShow] = useState(false);

  return (
    <div className="flex flex-col my-4 w-full">
      <label className="mb-2 text-[#414A53]  font-medium" htmlFor={name}>
        {isRequire && <span className={`text-red-600 ml-1`}>*</span>}
        <span>{label}</span>
      </label>
      <div className="flex items-center ">
        <input
          id={name}
          type={type}
          dir={dir}
          // className="bg-white border outline-0 rounded-lg  p-2 w-full pr-10 border-gray-200"
          className={cn(
            "file:text-foreground bg-white py-2 text-gray-500  placeholder:text-gray-500 selection:bg-primary selection:text-primary-foreground dark:bg-input/30  h-10 w-full min-w-0 rounded-md border border-gray-200  px-2  text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
            "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
            // className
          )}
          {...register(name)}
          placeholder={placeholder}
        />
        {Icon && <span className="-mr-8 text-gray-500">{Icon}</span>}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1 mr-1">
          {error.message?.toString()}
        </p>
      )}
    </div>
  );
}
