import Select, {
    StylesConfig,
    components,
    DropdownIndicatorProps,
    ClearIndicatorProps,
  } from "react-select";
  import { Controller, useFormContext } from "react-hook-form";
  import { Option } from "../../utils/interfaces";
  
  interface DropdownSelectProps {
    redDot?: Boolean;
    className?: string;
    fontSize?: string;
    minHeight?: string;
    maxHeight?: string;
    borderClassName?: string;
    label?: string;
    fullWidth?: boolean;
    isDisabled?:boolean;
    placeholder?: string | number | null;
    options?: Option[] | null;
    labelClass?: string | null;
    value?: Option | Option[] | null;
    name: string;
    onChange?: (newValue: Option | null) => void;
    direction?: "top" | "bottom";
    hideBorder?: boolean;
    inputBgColor?: string;
    mainClassName?: string;
    selectedInputColor?: string;
    iconColor?: string;
    containerPadding?: string;
    selectedFontSize?: string;
    hideIcon?: boolean;
    placeHolderFontSize?: string;
    borderRadius?: string;
    dropdownIconColor?: string;
    variant?: "default" | "rounded";
    noOptionsMessage?: string;
    disabled?: boolean;
  }
  
  const AppSelect = ({
    redDot = true,
    containerPadding = "2px 8px",
    options,
    placeholder,
    onChange,
    label,
    isDisabled= false,
    // value,
    className,
    direction = "bottom",
    hideBorder = false,
    inputBgColor = "#ffffff",
    mainClassName,
    selectedInputColor = "#030303",
    fontSize = "16px",
    hideIcon = false,
    dropdownIconColor = "white",
    name,
    variant = "default",
    noOptionsMessage = "No options",
  }: DropdownSelectProps) => {
    const customStyles: StylesConfig<Option, boolean> = {
      indicatorsContainer: (styles) => ({
        ...styles,
        marginBottom: variant === "rounded" ? "16px" : "3px",
      }),
      dropdownIndicator: (base) => ({
        ...base,
        position: variant === "rounded" ? "relative" : "static",
        top: "-5px",
        marginBottom: variant === "rounded" ? "5px" : "0px",
        svg: {
          stroke: variant === "rounded" ? dropdownIconColor : "",
        },
      }),
      option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isSelected ? "#558E99" : "#ffffff",
        color: state.isSelected ? "#ffffff" : "#333333",
        fontSize: variant === "rounded" ? "12px" : fontSize,
        fontWeight: "500",
        padding: "10px",
        outline: "none",
        borderWidth: "1px 1px 0px 1px",
        borderStyle: "solid",
        borderColor: "#00000014",
        cursor: "pointer",
        "&:hover": { backgroundColor: "#558E99", color: "#fff" },
      }),
      control: (styles, state) => ({
        ...styles,
        backgroundColor: variant === "rounded" ? "#223544" : inputBgColor,
        cursor: "pointer",
        minHeight: variant === "rounded" ? 28 : 44,
        maxHeight: variant === "rounded" ? 28 : 44,
        borderColor: hideBorder ? "transparent" : "#D0D5DD",
        borderRadius: variant === "rounded" ? 15 : 8,
  
        "&:hover": {
          border: "1px solid #558E99 !important",
          borderColor: state.isFocused ? "#558E99" : "",
        },
      }),
      singleValue: (styles) => ({
        ...styles,
        color: variant === "rounded" ? "white" : selectedInputColor,
        fontSize: variant === "rounded" ? "12px" : "",
        marginBottom: variant === "rounded" ? "28px" : "",
        marginLeft: variant === "rounded" ? "4px" : "",
      }),
      valueContainer: (provided) => ({ ...provided, padding: containerPadding }),
      menu: (provided) => ({
        ...provided,
        borderRadius: "6px",
        marginTop: "5px",
      }),
      menuList: (provided) => ({ ...provided, padding: "0" }),
      placeholder: (provided) => ({
        ...provided,
        fontSize: variant === "rounded" ? "12px" : "14px",
        color: "#a1a1a1",
        marginBottom: variant === "rounded" ? "28px" : "",
        marginLeft: variant === "rounded" ? "4px" : "",
      }),
      indicatorSeparator: (styles) => ({ ...styles, display: "none" }),
    };
    const { control } = useFormContext();
  
    return (
      <div className={`relative w-full cursor-pointer font-serif tracking-wider ${mainClassName} `}>
        <p className="text-base font-medium text-black2 mb-1">
          {label}
          {redDot && <span className="text-red-600">*</span>}
        </p>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              className={`${className}`}
              value={field.value}
              onChange={(value) => {
                field.onChange(value);
                onChange?.(value as Option | null);
              }}
              options={options ? options : defaultOptions}
              isSearchable={variant === "rounded" ? false : true}
              styles={customStyles}
              components={
                hideIcon
                  ? {
                      DropdownIndicator: () => null,
                      IndicatorSeparator: () => null,
                    }
                  : {
                      DropdownIndicator: CustomDropdownIndicator,
                      ClearIndicator: CustomClearIndicator,
                    }
              }
              menuPlacement={direction}
              isDisabled= {isDisabled}
              placeholder={placeholder ? placeholder.toString() : ""}
              noOptionsMessage={() => noOptionsMessage}
            />
          )}
        />
      </div>
    );
  };
  
  export default AppSelect;
  
  const CustomClearIndicator = (props: ClearIndicatorProps<Option, boolean>) => {
    return (
      <components.ClearIndicator {...props}>
        <svg
          height="14"
          width="14"
          viewBox="0 0 20 20"
          fill="none"
          stroke="#626262"
          strokeWidth="1.8"
        >
          <line x1="5" y1="5" x2="15" y2="15" />
          <line x1="5" y1="15" x2="15" y2="5" />
        </svg>
      </components.ClearIndicator>
    );
  };
  
  const defaultOptions: Option[] = [];
  
  const CustomDropdownIndicator = (
    props: DropdownIndicatorProps<Option, boolean>
  ) => {
    return (
      <components.DropdownIndicator {...props}>
        <svg
          height="17"
          width="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="#626262"
          strokeWidth="1.8"
        >
          <path d="M7 10l5 5 5-5" />
        </svg>
      </components.DropdownIndicator>
    );
  };
  