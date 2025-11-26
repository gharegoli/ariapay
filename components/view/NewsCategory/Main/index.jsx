import Pagination from "components/common/Pagination";
import useFetcher from "hooks/useFetcher";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

function Main({ data, type, title }) {
  const { get } = useFetcher();
  const [dataList, setDataList] = useState(null);
  const [page, setPage] = useState(1);
  const { query } = useRouter();

  useEffect(() => {
    if (page === 1) {
      scrollTo({ top: 0, behavior: "smooth" });
      return setDataList(data);
    }

    get(
      `list/${type}${
        query?.term_slug
          ? `?term_slug=${query?.term_slug}&term_taxonomy=category-${type}`
          : ""
      }`,
      (res) => {
        scrollTo({ top: 0, behavior: "smooth" });
        setDataList(res?.data);
      },
      { page }
    );
  }, [page, data, query]);

  return (
    <main>
      <div className="fade-in text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[17px] font-pinar gap-[9px] center mb-5 sm:mb-6">
        <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
        {title}
      </div>
      <ul>
        {dataList?.posts?.map((e) => (
          <li key={e?.id} className="mb-5 last:mb-0 fade-in">
            <Link
              href={`${e?.link}`}
              className="flex flex-col sm:flex-row items-center gap-3 sm:gap-[26px] hover:opacity-80 group"
            >
              <div className="relative h-fit w-full sm:w-fit">
                <Image
                  src={e?.image_full}
                  alt={e?.title}
                  width={50}
                  height={50}
                  layout="responsive"
                  className="rounded-[10px] sm:max-w-[240px] min-w-[240px] xl:max-w-[405px] xl:min-w-[405px]"
                />
                <div className="text-[#FCE8EC] text-sm sm:text-[18px] font-semibold bg-[#2860E6] px-[12px] py-[6px] sm:py-[7px] absolute bottom-5 sm:bottom-6 right-3 sm:right-5 rounded-[10px]">
                  {e?.categories?.length ? e?.categories[0]?.title : "بلاگ"}
                </div>
              </div>
              <div>
                <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-justify font-pinar text-[15px] sm:text-xl leading-[23px] sm:leading-[29px]">
                  {e?.title}
                </div>
                <div className="text-[#3B3B3B] dark:text-[#ECECEC] leading-[19px] sm:leading-[27px] text-[11px] sm:text-[18px] my-2 sm:my-[21px] text-justify sm:text-start">
                  {e?.excerpt?.slice(0, 150)}...
                </div>
                <div className="center">
                  <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-[13px] sm:text-[15px]">
                    {e?.author}
                  </span>
                  <i className="block bg-[#181818] dark:bg-[#ECECEC] w-[3px] h-[3px] rounded-full mx-2.5"></i>
                  <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-[13px] sm:text-[15px]">
                    {new Date(e?.last_date)?.toLocaleDateString("fa-IR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <i className="block bg-[#181818] dark:bg-[#ECECEC] w-[3px] h-[3px] rounded-full mx-2.5"></i>
                  <span className="text-[#2860E6] font-semibold text-[13px] sm:text-[15px]">
                    ادامه مطلب
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination
        total_pages={data?.total_pages}
        currentPage={page}
        setPage={setPage}
      />
    </main>
  );
}

export default Main;
