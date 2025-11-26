import dynamic from "next/dynamic";
import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import classes from "hooks/classes";
import Link from "next/link";

const IconSearch = dynamic(
  () => import("components/layout/MainLayout/icons/IconSearch.svg"),
  { ssr: false }
);

const cats = [
  {
    text: "خدمات",
    value: "service",
  },
  {
    text: "اخبار",
    value: "news",
  },
  {
    text: "آموزش",
    value: "learn",
  },
];

function Search() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="sm:relative z-50">
        <div className="center border border-solid border-[#DBDBDB] dark:border-[#305CC8] rounded-[4px] h-[48px] w-full pl-3 sm:pl-3.5 pr-3">
          <input
            type="text"
            placeholder="جستجو خدمات و مقاله"
            className="w-full h-full bg-[#fff] bg-opacity-0 outline-none border-none text-[#2D2D2D] placeholder:text-[#2D2D2D] dark:text-[#fff]  dark:placeholder:text-[#f5f5f5] text-sm sm:text-base"
          />
          <IconSearch className="scale-90 sm:scale-100 dark:[&>*]:stroke-[#fff]" />
        </div>
        <div
          className={classes(
            open
              ? "opacity-100"
              : "opacity-0 translate-y-40 select-none pointer-events-none",
            "absolute left-0 top-0 sm:-top-4  rounded-b-lg rounded-t-none bg-[#fff] dark:bg-[#152C64] lg:rounded-lg py-4 px-3.5 w-full sm:w-[449px] min-h-[290px] sm:min-h-[308px]"
          )}
        >
          <div className="center border border-solid border-[#DBDBDB] dark:border-[#305CC8] rounded-[4px] h-[42px] w-full pl-2 sm:pl-3.5 pr-3">
            <input
              type="text"
              placeholder="جستجو خدمات و مقاله"
              className="w-full h-full bg-[#fff] bg-opacity-0 outline-none border-none text-[#2D2D2D] placeholder:text-[#2D2D2D] dark:text-[#fff]  dark:placeholder:text-[#f5f5f5] text-xs"
            />
            <IconSearch className="scale-90 sm:scale-100 dark:[&>*]:stroke-[#fff]" />
          </div>
          <div>
            <div className="center-between rounded-lg bg-[#F5F5F5] dark:bg-[#14337E] w-full h-[42px] sm:h-[49px] my-3.5 sm:my-[17px] gap-[11px] px-1.5">
              {cats?.map((e, i) => (
                <button
                  key={i}
                  className={classes(
                    i === 0
                      ? "bg-[#E5EBFB] text-[#2860E6] dark:bg-[#2860E6] dark:text-[#fff] font-semibold"
                      : "text-[#363636] hover:bg-[#dadada] dark:text-[#F6F6F6] dark:hover:bg-[#12295f]",
                    "rounded-md sm:rounded-lg h-[30px] sm:h-[35px] w-full text-[13px]"
                  )}
                >
                  {e?.text}
                </button> //
              ))}
            </div>
            <div>
              {[1, 2, 3]?.map((e, i) => (
                <div
                  key={i}
                  className="mb-4 sm:mb-[17px] last:mb-0 hover:opacity-80"
                >
                  <Link
                    href="#"
                    className="center gap-3 sm:gap-4 text-[#2D2D2D] dark:text-[#fff] font-normal text-sm sm:text-base"
                  >
                    <span className="bg-[#F5F5F5] dark:bg-[#1F4092] w-[33px] h-[33px] rounded-full full-center">
                      <IconSearch className="scale-90 dark:[&>*]:stroke-[#fff]" />
                    </span>
                    پرداخت های ارزی
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        onClick={() => {
          if (open) {
            setOpen(false);
          }
        }}
        className={classes(
          open ? "" : " opacity-0 select-none pointer-events-none",
          "fixed top-0 left-0 w-full h-full bg-[#00000026] z-10"
        )}
      ></div>
    </>
  );
}

export default Search;
