import React, { useRef } from "react";
import Datepicker from "react-tailwindcss-datepicker";
import { FiX } from "react-icons/fi";
import { MdOutlineCalendarToday } from "react-icons/md";
import { Controller, useFormContext } from "react-hook-form";
import { PopoverDirectionType } from "react-tailwindcss-datepicker";

type DateRangePickerProps = {
  label?: string;
  name: string;
  dateFormat?: string;
  minDate?: Date;
  maxDate?: Date;
  direction?: PopoverDirectionType;
  disabled?: boolean;
  disableFutureDates?: boolean;
  required?: boolean;
};

const DateRangePicker: React.FC<DateRangePickerProps> = ({
  label,
  name,
  dateFormat = "MMM DD,YYYY",
  minDate,
  maxDate,
  direction,
  disabled = false,
  disableFutureDates = false,
  required,
}) => {
  const { control } = useFormContext();
  const today = new Date();
  const inputRef = useRef<HTMLDivElement>(null);
  const effectiveMaxDate = disableFutureDates ? today : maxDate ?? null;

  return (
    <div ref={inputRef} className="relative inline-block w-full">
      {label && (
        <p className="text-black2 font-medium text-base mb-1">
          {label} {required && <span className="text-red">*</span>}
        </p>
      )}
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <div className="text-base font-normal border border-bordercolor text-black focus:border-lightblue hover:border-lightblue shadow-custominput h-11 flex w-full bg-white pl-1 sm:px-3 py-2.5 ring-offset-primary placeholder:text-muted-foreground focus-visible:outline-none rounded-lg">
            <Datepicker
              {...field}
              inputClassName="outline-none placeholder:text-[#8c8c8c] placeholder:font-normal sm:text-sm sm:placeholder:text-base placeholder:text-sm"
              primaryColor="cyan"
              asSingle={false} // Allowing range selection
              useRange={true} // Enable range selection
              minDate={minDate}
              maxDate={effectiveMaxDate}
              popoverDirection={direction || "down"}
              toggleIcon={(open) =>
                open ? <MdOutlineCalendarToday /> : <FiX />
              }
              displayFormat={dateFormat}
              disabled={disabled}
              placeholder="Select Date Range"
            />
          </div>
        )}
      />
    </div>
  );
};

export default DateRangePicker;
