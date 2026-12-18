import { Eye, EyeOff, User } from "lucide-react";
import { useState } from "react";

const Input = ({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  isSelect,
  options,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        {label}
      </label>

      <div className="relative">
        {isSelect ? (
          <select
            className="w-full pl-4 pr-4 py-3 bg-transparent outline-none border border-gray-300 rounded-md  text-gray-700 leading-tight focus:outline-none focus:border-blue-400"
            value={value}
            onChange={onChange}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={
              type === "password" ? (showPassword ? "text" : "password") : type
            }
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full pl-4 pr-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
          />
        )}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
