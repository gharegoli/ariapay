function Header() {
  return (
    <header className="fade-in container mt-6 sm:mt-11">
      <div className="flex items-center sm:items-start md:items-center justify-center sm:justify-between flex-col md:flex-row gap-y-5">
        <h1 className="text-[#323232] dark:text-[#E7E7E7] text-xl 2md:text-[27px] leading-8 2md:leading-[46px] text-center sm:text-start">
          <strong className="text-[#2860E6] dark:text-[#E7E7E7] block font-bold">
            سوالات متداول
          </strong>
          اکثر سوالات کاربران را در اینجا پاسخ داده ایم
        </h1>
        {/* <div className="center bg-[#F2F2F2] hover:bg-[#e9e9e9] dark:bg-[#0D2050] dark:hover:bg-[#0a2363] rounded-lg w-full max-w-[380px] lg:max-w-[442px] h-[46px] md:h-[63px] md:gap-[9px]">
          <label
            htmlFor="search"
            className=" w-10 md:w-[59px] min-w-10 md:min-w-[59px] h-[49px] full-center"
          >
            <IconSearch className="dark:[&>*]:stroke-[#fff] scale-75 md:scale-100" />
          </label>
          <input
            type="text"
            placeholder="جستجو در میان سوالات"
            className="placeholder:text-[#838383] text-[#494949] dark:text-[#DCDCDC] dark:placeholder:text-[#DCDCDC] font-semibold text-sm md:text-[19px] bg-[#fff] bg-opacity-0 w-full h-full outline-none border-none "
          />
        </div> */}
      </div>
    </header>
  );
}

export default Header;
