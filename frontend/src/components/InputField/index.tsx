import { HTMLProps, memo, ReactNode, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

export interface InputFieldProps extends HTMLProps<HTMLInputElement> {
  name: string;
  label?: string;
  togglePasswordVisibility?: boolean;
  containerClassName?: string;
  extras?: ReactNode;
  redDot?: Boolean;
  iconPlaceHolder?: string | ReactNode;
}

const InputField = ({
  redDot = true,
  name,
  label = "",
  className,
  type,
  togglePasswordVisibility = false,
  containerClassName = "",
  extras,
  iconPlaceHolder,
  ...props
}: InputFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const { control } = useFormContext();

  return (
    <div className={`relative  w-full ${containerClassName}`}>
      {label && (
        <label
          htmlFor={label}
          className="mb-1 text-sm font-medium text-gray-700 block"
        >
          {label}
          {redDot && <span className="text-red-500">*</span>}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            className={`[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-sm sm:text-base placeholder:text-sm sm:placeholder:text-base font-normal border border-bordercolor text-black !placeholder-gray focus:border-lightblue hover:border-lightblue shadow-custominput h-11 flex w-full bg-white px-3 py-2.5 ring-offset-primary file:border-0 file:bg-transparent file:font-normal placeholder:text-muted-foreground focus-visible:outline-none rounded-lg ${className}`}
            type={togglePasswordVisibility && showPassword ? "text" : type}
            {...props}
            id={label}
            {...field}
          />
        )}
      />
      {extras}
      {togglePasswordVisibility && (
        <div
          onClick={() => setShowPassword(!showPassword)}
          className="right-3 bottom-1.5 absolute transform -translate-y-1/2 cursor-pointer"
        >
          {showPassword ? (
            <FaRegEyeSlash className="text-black" />
          ) : (
            <FaRegEye className="text-black" />
          )}
        </div>
      )}
      {iconPlaceHolder && (
        <div className="right-3 -bottom-0.5 absolute transform -translate-y-1/2 cursor-pointer">
          {iconPlaceHolder}
        </div>
      )}
    </div>
  );
};

export default memo(InputField);
