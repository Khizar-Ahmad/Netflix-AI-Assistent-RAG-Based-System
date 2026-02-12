import { cn } from "../../utils/utils";
import { memo, TextareaHTMLAttributes } from "react";
import { Controller, useFormContext } from "react-hook-form";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label?: string;
  className?: string;
  containerClassName?: string;
  labelClassName?: string;
}

const Textarea = ({
  name,
  label,
  className,
  containerClassName,
  labelClassName,
  ...props
}: TextareaProps) => {
  const { control } = useFormContext();
  return (
    <div className={cn("w-full", containerClassName)}>
      {label && (
        <label
          className={cn(
            "text-sm font-medium text-gray-700 block mb-1",
            labelClassName
          )}
        >
          {label}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <textarea
            {...props}
            {...field}
            className={`border border-gray-6 text-sm sm:text-base text-black2 !placeholder-gray-2 rounded-lg w-full outline-none p-3 sm:p-5 h-[100px] focus:border-lightblue hover:border-lightblue shadow-input resize-none ${className}`}
          />
        )}
      />
    </div>
  );
};

export default memo(Textarea);
