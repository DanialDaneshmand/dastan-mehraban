"use client";

import { useEffect, useState } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { LuCalendarDays } from "react-icons/lu";

interface Props {
  value?: string;
  onChange: (date: string) => void;
  label?: string;
  error?: string;
  required?: boolean;
}

export default function JalaliDatePicker({
  value,
  onChange,
  label,
  error,
  required,
}: Props) {
  const [internalValue, setInternalValue] = useState<string>("");

  useEffect(() => {
    if (value) {
      setInternalValue(value);
    } else {
      const today = new DateObject({
        calendar: persian,
        locale: persian_fa,
      }).format("YYYY/MM/DD");

      setInternalValue(today);
      onChange(today);
    }
  }, [value, onChange]);

  return (
    <div className="w-full  my-4" dir="rtl">
      {label && (
        <label className="flex items-center text-gray-700">
          {required && <span className="text-red-500">*</span>}
          <span className="mb-2 text-[#414A53]  font-medium mr-1">{label}</span>
        </label>
      )}

      <DatePicker
        style={{ width: "100%", display: "block" }}
        calendar={persian}
        locale={persian_fa}
        value={internalValue}
        onChange={(date: DateObject) => {
          const formatted = date ? date.format("YYYY/MM/DD") : "";
          setInternalValue(formatted);
          onChange(formatted);
        }}
        calendarPosition="bottom-right"
        render={(value, openCalendar) => (
          <div
            onClick={openCalendar}
            className="flex w-full h-10 mt-2 cursor-pointer items-center overflow-hidden rounded-lg border border-gray-200 bg-white  transition-all focus-within:border-gray-400"
          >
            

            <div className="flex flex-1 items-center justify-start px-3">
              <span
                className={`text-[13px] tracking-tight ${
                  value ? "text-gray-500" : "text-gray-300"
                } font-medium`}
              >
                {value}
              </span>
            </div>
            <div className="flex h-full items-center justify-center border-gray-200 bg-gray-50/80 px-3 text-gray-500">
              <LuCalendarDays size={18} />
            </div>
          </div>
        )}
      />

      {error && (
        <p className="text-[10px] text-red-500 mt-1 font-medium">{error}</p>
      )}
    </div>
  );
}