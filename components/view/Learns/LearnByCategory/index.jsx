import classes from "hooks/classes";
import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import useSWR from "swr";

const IconArrowLeft2 = dynamic(() => import("icons/IconArrowLeft2.svg"), {
  ssr: false,
});
const IconArrowLeft2Dark = dynamic(
  () => import("icons/IconArrowLeft2Dark.svg"),
  {
    ssr: false,
  }
);

function LearnByCategory({ categoryList }) {
  const [activeCat, setActiveCat] = useState(null);
  const indexCat = categoryList?.findIndex((x) => x?.id === activeCat);
  const nameCat = categoryList ? categoryList[indexCat]?.name : null;
  const { get } = useFetcher();
  const { data } = useSWR(
    activeCat && `list/trainings${activeCat ? `?term_id=${activeCat}` : ""}`,
    get
  );

  useEffect(() => {
    if (categoryList) {
      setActiveCat(categoryList[0]?.id);
    }
  }, [categoryList]);

  return (
    <section className="fade-in container mt-4 sm:mt-16 mb-16 sm:mb-0 sticky -z-0">
      <header className="flex-col lg:flex-row center-between gap-x-4 gap-y-10">
        <h2 className="min-w-fit center font-semibold text-2xl xl:text-[28px] text-[#222222] dark:text-[#fff]">
          مقالات مرتبط <span className="text-[#2860E6] mr-1">{nameCat}</span>
        </h2>
        <div className="center bg-[#F5F5F5] dark:bg-[#152C64] px-2 sm:px-2.5 h-[50px] sm:h-[70px] gap-[9px] sm:gap-[36px] rounded-lg overflow-auto none-scroll">
          {categoryList?.map((e) => (
            <button
              onClick={() => setActiveCat(e?.id)}
              className={classes(
                e?.id === activeCat
                  ? "bg-[#2860E6] text-[#fff]"
                  : "text-[#3B3B3B] dark:text-[#FFFFFF]",
                "px-[14px] h-[34px] sm:h-[47px] rounded-lg hover:opacity-80 font-semibold min-w-fit text-xs sm:text-base"
              )}
              key={e?.id}
            >
              {e?.name}
            </button>
          ))}
        </div>
      </header>
      <div className="flex items-start gap-8 xl:gap-[64px] mt-8">
        <div
          className="w-full light-scroll max-h-[393px] sm:max-h-[443px] overflow-auto pr-3 sm:pr-5"
          dir="ltr"
        >
          <ul dir="rtl">
            {data?.posts?.map((e) => (
              <li key={e?.id} className="mb-[9px] sm:mb-[19px] last:mb-0">
                <Link
                  href={`${e?.link}`}
                  className="text-[#3B3B3B] dark:text-[#F0F0F0] font-semibold text-[13px] sm:text-[17px] pl-2.5 pr-3 sm:px-3.5 min-h-[58px] bg-[#F5F5F5] sm:bg-[#ECF2FF] dark:bg-[#152C64] center-between w-full rounded-[10px] hover:opacity-80 gap-1"
                >
                  {e?.title}
                  <span className="bg-[#C9D9FC] dark:bg-[#0D2050] w-7 sm:w-[36px] h-7 sm:h-[36px] full-center rounded-[9px]">
                    <IconArrowLeft2 className="dark:hidden scale-[0.7] sm:scale-100" />
                    <IconArrowLeft2Dark className="hidden dark:inline scale-[0.7] sm:scale-100" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={`${data?.posts[0]?.link}`}
          className="w-[418px] min-w-[418px] bg-[#fff] dark:bg-[#152C64] shadow-[9px_15px_55px_0px_#0000000F] rounded-[9px] px-[17px] py-[22px] hidden lg:block group hover:opacity-85"
        >
          {/* <div className="text-[#3B3B3B] dark:text-[#E9E9E9] font-semibold text-[17px] mb-[9px]">
            محبوب ترین آموزش این دسته
          </div> */}
          <div className="relative overflow-hidden rounded-lg">
            <Image
              src={data?.posts[0]?.image_thumb}
              alt={data?.posts[0]?.title}
              width={70}
              height={50}
              layout="responsive"
              className="rounded-lg group-hover:scale-105"
            />
          </div>
          <div className="text-[#292929] dark:text-[#E4E4E4] font-semibold text-[17px] text-justify mt-[13px] mb-[5px]">
            {data?.posts[0]?.title}
          </div>
          <div className="text-[#585858] dark:text-[#fff] text-justify text-[18px] leading-6">
            {data?.posts[0]?.excerpt}
          </div>
        </Link>
      </div>
    </section>
  );
}

export default LearnByCategory;
