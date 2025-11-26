import { getLastSlug } from "components/common/Sliders/LastBlogs/Card";
import Image from "next/image";
import Link from "next/link";

function CategoryNews({ data }) {
  return (
    <section className="mt-2">
      <div className="fade-in text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-sm sm:text-[17px] font-pinar gap-[9px] center mb-5">
        <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
        اخبار روز
      </div>
      <div className="grid grid-cols-12 gap-y-[28px] sm:gap-y-[15px] gap-x-[19px]">
        {data?.map((e, i) => (
          <div
            key={e?.id}
            href={`${e?.link}`}
            className="fade-in col-span-12 md:col-span-6 block hover:opacity-80 group"
          >
            <div className="relative rounded-[10px] overflow-hidden">
              <Link href={e?.link}>
                <Image
                  src={e?.image_full}
                  alt={e?.title}
                  width={50}
                  height={50}
                  layout="responsive"
                  className="group-hover:scale-110"
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 30vw, 20vw"
                />
              </Link>
              {e?.categories?.length && getLastSlug(e?.categories[0]?.link) ? (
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
            <Link href={e?.link}>
              <h2 className="text-[#2E2E2E] dark:text-[#ECECEC] font-semibold text-[15px] sm:text-[17px] text-justify mt-4 font-pinar">
                {e?.title}
              </h2>
            </Link>
            <p className="text-[#3B3B3B] dark:text-[#ECECEC] text-[11px] sm:text-sm text-justify my-2 sm:my-[12px]">
              {e?.excerpt?.slice(0, 150)}...
            </p>
            <div className="center">
              <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-[13px] sm:text-sm">
                {e?.author}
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
              <Link href={e?.link}>
                <span className="text-[#2860E6] font-semibold text-[13px] sm:text-sm">
                  ادامه مطلب
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategoryNews;
