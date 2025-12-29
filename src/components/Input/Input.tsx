import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { EyeIcon, EyeOffIcon, XIcon } from "../../../public/Icons";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
  register?: UseFormRegisterReturn;
}

const Input: React.FC<InputProps> = ({
  type = "text",
  clearable,
  register,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const togglePassword = () => setShowPassword((prev) => !prev);
  const handleClear = () => setInputValue("");

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <input
        type={type === "password" && showPassword ? "text" : type}
        {...register}
        {...props}
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          props.onChange?.(e);
        }}
        className="border border-gray-300 rounded px-3 pr-10 py-2 w-full
        focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {type === "password" && (
        <button
          type="button"
          className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-500"
          onClick={togglePassword}
        >
          {showPassword ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      )}

      {clearable && inputValue && (
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
          onClick={handleClear}
        >
          <XIcon />
        </button>
      )}
    </div>
  );
};

export default Input;
