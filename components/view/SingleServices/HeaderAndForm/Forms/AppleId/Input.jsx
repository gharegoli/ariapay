function Input({ id, label, type = "text" }) {
  return (
    <div className="relative rounded-md lg:rounded-lg bg-[#F6F6F9] hover:bg-[#e7e7e9] dark:bg-[#0D2050] dark:hover:bg-[#081841] h-[45px] sm:h-12 lg:h-[63px] sm:text-[17px] w-full sm:max-w-[295px] center-between pr-3.5 pl-5 sm:pl-6">
      <input
        id={id}
        name={id}
        type={type}
        className="w-full bg-[#fff] bg-opacity-0 h-full outline-none border-none text-sm sm:text-[17px] text-[#2B2020] dark:text-[#fff]"
      />
      <div className="text-[#2B2020] dark:text-[#fff] sm:text-[17px] min-w-fit text-sm">
        {label}
      </div>
    </div>
  );
}

export default Input;
