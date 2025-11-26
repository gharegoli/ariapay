import dynamic from "next/dynamic";

const IconSearch = dynamic(
  () => import("components/layout/MainLayout/icons/IconSearch.svg"),
  { ssr: false }
);

function Search() {
  return (
    <div className="absolute left-2/4 bottom-0 -translate-x-2/4 w-full max-w-[1034px] px-5 translate-y-[70%]">
      <div className="w-full bg-[#fff] dark:bg-[#152C64] shadow-[0px_7px_44px_0px_#00000012] rounded-lg h-[135px] sm:h-[110px] gap-y-[7px] gap-x-[18px] full-center px-2 sm:px-7 flex-col sm:flex-row">
        <div className="w-full bg-[#f5f5f5] dark:border-opacity-0 dark:bg-[#091D4E] border border-solid border-[#BFBFBF] h-[55px] sm:h-[71px] rounded-lg px-3.5 sm:px-[14px] full-center gap-3.5 sm:gap-[19px]">
          <div className="full-center bg-[#E2EBFF] rounded-lg w-[39px] sm:w-[52px] h-[39px] sm:h-[52px] min-w-[39px] sm:min-w-[52px]">
            <IconSearch className="[&>*]:stroke-[#2860E6] scale-105 sm:scale-[1.25]" />
          </div>
          <input
            type="text"
            placeholder="مطلب مورد نظرتان را جستجو کنید"
            className="text-[#4A4A4A] placeholder:text-[#4A4A4A] dark:text-[#EDEDED] dark:placeholder:text-[#EDEDED]  font-semibold text-[13px] sm:text-[18px] bg-[#fff0] w-full outline-none border-none"
          />
        </div>
        <button className="full-center text-[#F5F5F5] font-semibold text-sm sm:text-[18px] rounded-lg bg-[#2860E6] w-full sm:w-[184px] min-w-[184px] h-[51px] sm:h-[71px] glass hover:opacity-80">
          جستجو مطلب
        </button>
      </div>
    </div>
  );
}

export default Search;
