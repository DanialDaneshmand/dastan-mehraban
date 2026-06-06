import { Controller } from "react-hook-form";

type SelectProps = {
  control: any;
  label: string;
  isRequire?: boolean;
  name: string;
  className?: string;
  options: { id: number; title: string; value: string }[];
};

export default function Select({
  control,
  label,
  isRequire,
  name,
  className,
  options,
}: SelectProps) {
  return (
    <div>
      <label className="block text-sm font-bold mb-3">
        <span className="text-red-600 ">*</span>
        <span className="text-[#414A53] mr-1">{label}</span>
      </label>
      <Controller
        control={control}
        name={name}
        rules={{ required: isRequire }}
        render={({ field }) => (
          <select
            {...field}
            className={`w-full border h-10 text-gray-400 border-gray-200 rounded-md p-2 bg-white ${className}`}
          >
            {options.map((option) => (
              <option value={option.value} key={option.id}>
                {option.title}
              </option>
            ))}
            
          </select>
        )}
      />
    </div>
  );
}
