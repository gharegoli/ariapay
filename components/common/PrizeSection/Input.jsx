function Input({ id, label, icon, placeholder, value, onChange, size = "large" }) {
    const isSmall = size === "small";

    return (
        <div className="w-full">
            <label
                htmlFor={id}
                className={`text-[#eee] 
          ${isSmall ? "text-[13px]" : "text-sm sm:text-[15px]"}`}
            >
                {label}
            </label>

            <div
                className={`center border border-solid border-[#d6d6d679] 
          rounded-md sm:rounded-[7px] w-full
          ${isSmall ? "h-[40px] px-2 gap-1" : "h-[45px] sm:h-[56px] px-2 sm:px-3 gap-1 sm:gap-2"}
          mt-1.5`}
            >
                <span className={`${isSmall ? "scale-85" : "scale-90 sm:scale-100"}`}>
                    {icon}
                </span>

                <input
                    type="text"
                    className={`w-full bg-[#fff] bg-opacity-0 border-none outline-none 
            placeholder:text-[#eee] text-[#f5f5f5] 
            ${isSmall ? "text-[13px]" : "text-[13px] sm:text-base"}`}
                    placeholder={placeholder}
                    id={id}
                    name={id}
                    {...(value ? { value } : {})}
                    {...(onChange ? { onChange } : {})}
                />
            </div>
        </div>
    );
}

export default Input;
