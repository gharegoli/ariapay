import classes from "hooks/classes";
// import IconDate from "icons/Date.svg";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { useRouter } from "next/router";

function MyDatePicker({
  id,
  label,
  placeholder = "",
  type = "text",
  onChange = null,
  value = new Date(),
  labelIcon = null,
  tooltip = null,
  disabled = false,
}) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="text-sm text-[#242424] mb-[7px] block">
        {label}
        <span
          className="group center flex-wrap relative"
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
        >
          {labelIcon}
          {tooltip && (
            <span className="block bg-[#000000CC] rounded-xl sm:rounded-3xl py-3 sm:py-5 px-4 sm:px-8 text-[#F5F5F5] font-smeibold full-center opacity-0 group-hover:opacity-100 transition-medium  mx-0.5 sm:mx-1 absolute top-2/4 left-7 rtl:right-7 min-w-max -translate-y-2/4 text-sm sm:text-base">
              {tooltip}
            </span>
          )}
        </span>
      </label>
      <div className={"custom-date-picker"}>
        <DatePicker
          onChange={onChange}
          value={value}
          type="custom"
          calendarPosition="top-right"
          monthYearSeparator=""
          disabled={disabled}
          {...{
            calendar: persian,
            locale: persian_fa,
          }}
          renderButton={(direction, handleClick) => (
            <button title={"بعدی"} onClick={handleClick}>
              {direction === "right" ? (
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 25 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="rotate-180"
                >
                  <path
                    d="M9.5 5.5L15.5 12.5L9.5 19.5"
                    stroke="#1C1C1C"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 25 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.5 5.5L15.5 12.5L9.5 19.5"
                    stroke="#1C1C1C"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              )}
            </button>
          )}
          render={(_, openCalendar) => (
            <div
              className="center border border-solid border-[#D6D6D6] h-[50px] sm:h-[60px] rounded-lg px-3.5 gap-2"
              onClick={openCalendar}
            >
              <input
                type={type}
                placeholder={placeholder}
                name={id}
                id={id}
                className="w-full h-full bg-[#fff] bg-opacity-0 border-none outline-none placeholder:text-[#757575] text-sm sm:text-base"
                value={new Date(value)?.toLocaleDateString("fa-IR", {
                  month: "long",
                  year: "numeric",
                  day: "numeric",
                })}
                disabled={disabled}
              />
            </div>
          )}
        />
      </div>
    </div>
  );
}

export default MyDatePicker;
