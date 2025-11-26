import classes from "hooks/classes";
import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BeatLoader } from "react-spinners";
import useSWR from "swr";

const IconSearch = dynamic(
  () => import("components/layout/MainLayout/icons/IconSearch.svg"),
  { ssr: false }
);

function Search() {
  const { get } = useFetcher(false);
  const [search, setSearch] = useState("");
  const { isLoading, data } = useSWR(
    search !== "" && `search?query=${search}&post_type=trainings`,
    get
  );

  const handelSearch = (event) => {
    const value = event?.target?.value;

    setSearch(value);
  };

  useEffect(() => {
    if (typeof window != "undefined") {
      if (search) {
        const html = document.querySelector("html");

        if (!html.className?.includes("scroll-remove")) {
          html.classList.add("scroll-remove");
        }
      } else {
        const html = document.querySelector("html");

        if (html.className?.includes("scroll-remove")) {
          html.classList.remove("scroll-remove");
        }
      }
    }
  }, [search]);

  return (
    <>
      <div className="z-[11] absolute left-2/4 bottom-0 -translate-x-2/4 w-full max-w-[1034px] px-5 translate-y-[70%]">
        <div className="relative w-full bg-[#fff] dark:bg-[#152C64] shadow-[0px_7px_44px_0px_#00000012] rounded-lg h-[135px] sm:h-[110px] gap-y-[7px] gap-x-[18px] full-center px-2 sm:px-7 flex-col sm:flex-row">
          <div className="w-full bg-[#f5f5f5] dark:border-opacity-0 dark:bg-[#091D4E] border border-solid border-[#BFBFBF] h-[55px] sm:h-[71px] rounded-lg px-3.5 sm:px-[14px] full-center gap-3.5 sm:gap-[19px]">
            <div className="full-center bg-[#E2EBFF] rounded-lg w-[39px] sm:w-[52px] h-[39px] sm:h-[52px] min-w-[39px] sm:min-w-[52px]">
              {!isLoading && (
                <IconSearch className="[&>*]:stroke-[#2860E6] scale-105 sm:scale-[1.25]" />
              )}
              {isLoading && <BeatLoader color="#2860E6" size={8} />}
            </div>
            <input
              type="text"
              placeholder="مطلب مورد نظرتان را جستجو کنید"
              className="text-[#4A4A4A] placeholder:text-[#4A4A4A] dark:text-[#EDEDED] dark:placeholder:text-[#EDEDED]  font-semibold text-[13px] sm:text-[18px] bg-[#fff0] w-full outline-none border-none"
              onChange={handelSearch}
              value={search}
            />
          </div>
          <button className="full-center text-[#F5F5F5] font-semibold text-sm sm:text-[18px] rounded-lg bg-[#2860E6] w-full sm:w-[184px] min-w-[184px] h-[51px] sm:h-[71px] glass hover:opacity-80">
            جستجو مطلب
          </button>
          {data?.results && (
            <ul
              dir="ltr"
              className="absolute w-full rounded-b-lg bg-white z-[1000] top-[130px] sm:top-[105px] shadow-[0px_6px_7px_rgba(0,0,0,0.05)] pb-1.5 sm:pb-3 max-h-[300px] sm:max-h-[350px] overflow-auto light-scroll"
            >
              {data?.results?.map((e, i) => (
                <li key={e?.id} dir="rtl">
                  <Link
                    href={`${e?.link}`}
                    className="center px-2 sm:px-6 py-1.5 sm:py-2.5 group gap-1 hover:opacity-80 text-sm sm:text-base text-right"
                    title={e?.title}
                    aria-label={e?.title}
                  >
                    <i className="bg-primary w-0 h-1 rounded-[4px] group-hover:w-6 block"></i>
                    {e?.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div
        onClick={() => setSearch("")}
        className={classes(
          "fixed top-0 left-0 w-full h-screen z-10 bg-[#000] bg-opacity-30",
          search === "" ? "opacity-0 select-none pointer-events-none" : ""
        )}
      ></div>
    </>
  );
}

export default Search;
