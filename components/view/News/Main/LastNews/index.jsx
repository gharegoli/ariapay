import { getLastSlug } from "components/common/Sliders/LastBlogs/Card";
import Image from "next/image";
import Link from "next/link";

function LastNews({ showBtn = true, data }) {
  return (
    <section className="mt-6 mb-6">
      <div className="fade-in text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-sm sm:text-[17px] font-pinar gap-[9px] center mb-3">
        <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
        جدیدترین خبر ها
      </div>
      <ul>
        {data?.map((e) => (
          <li key={e?.id} className="mb-5 last:mb-0 fade-in">
            <div
              href={`${e?.link}`}
              className="flex flex-col sm:flex-row gap-3 sm:gap-5 hover:opacity-80 group"
            >
              <div className="relative h-fit">
                <Link href={e?.link}>
                  <Image
                    src={e?.image_full}
                    alt={e?.title}
                    width={50}
                    height={50}
                    layout="responsive"
                    className="rounded-[10px] sm:max-w-[240px] min-w-[240px] xl:max-w-[315px] xl:min-w-[315px]"
                    sizes="(max-width: 768px) 30vw, (max-width: 1200px) 20vw, 10vw"
                  />
                </Link>
                {e?.categories?.length &&
                getLastSlug(e?.categories[0]?.link) ? (
                  <Link
                    href={
                      getLastSlug(e?.link, 1) +
                      "/list/" +
                      getLastSlug(e?.categories[0]?.link)
                    }
                    className="text-[#fff] text-xs font-bold bg-[#1955E5] dark:bg-[#1A45AC] rounded-[9px] px-[11px] py-[7px] absolute top-4 right-3.5"
                  >
                    {e?.categories[0]?.title}
                  </Link>
                ) : null}
              </div>
              <div className="pt-2.5">
                <Link
                  href={e?.link}
                  className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-base text-justify font-pinar"
                >
                  {e?.title}
                </Link>
                <div className="text-[#3B3B3B] dark:text-[#ECECEC] leading-[19px] sm:leading-[27px] text-xs sm:text-sm my-2 sm:my-[23px] text-justify sm:text-start">
                  {e?.excerpt?.slice(1, 75)}...
                </div>
                <div className="center">
                  <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-[13px] sm:text-sm">
                    {e?.author}{" "}
                  </span>
                  <i className="block bg-[#181818] dark:bg-[#ECECEC] w-[3px] h-[3px] rounded-full mx-2.5"></i>
                  <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-[13px] sm:text-sm">
                    {new Date(e?.last_date)?.toLocaleDateString("fa-IR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <i className="block bg-[#181818] dark:bg-[#ECECEC] w-[3px] h-[3px] rounded-full mx-2.5"></i>
                  <Link
                    href={e?.link}
                    className="text-[#2860E6] font-semibold text-[13px] sm:text-sm"
                  >
                    ادامه مطلب
                  </Link>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {showBtn && (
        <Link
          href="/news/list"
          className="fade-in full-center font-semibold text-[13px] sm:text-[18px] w-full h-[46px] sm:h-[65px] text-[#3B3B3B] dark:text-[#fff] bg-[#EBEBEB] hover:bg-[#dadada] dark:bg-[#2860E6] dark:hover:bg-[#2254ca] glass mt-8 rounded-[10px]"
        >
          مشاهده بیشتر
        </Link>
      )}
    </section>
  );
}

export default LastNews;
