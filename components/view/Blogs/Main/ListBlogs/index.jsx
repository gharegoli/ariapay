import classes from "hooks/classes";
import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";

const IconWrite = dynamic(() => import("icons/IconWrite.svg"), { ssr: false });
const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});

function ListBlogs() {
  const { get } = useFetcher();
  const { data } = useSWR(`list/blog`, get);

  return (
    <section>
      <h3 className="text-title text-base sm:text-[25px] font-bold center gap-1.5 sm:gap-[19px] mb-5 sm:mb-[30px]">
        <i className="block rounded-[3px] bg-[#2860E6] w-2.5 h-2.5 sm:w-3.5 sm:h-3.5"></i>
        لیست آخرین مقالات
      </h3>
      <ul className="bg-[#fff] dark:bg-[#0D2050] rounded-[10px] w-full overflow-hidden shadow-[0px_7px_44px_0px_#00000012] sm:shadow-none">
        {data?.posts?.map((e, i) => (
          <li key={e?.id} className="">
            <Link
              href={`${e?.link}`}
              className={classes(
                i === 0 ? "pt-5 sm:pt-10" : "",
                i === data?.posts?.length - 1 ? "pb-4" : "",
                "px-3 sm:px-8 py-[18px] sm:py-7 hover:bg-[#f5f5f5] dark:hover:bg-[#09215c] block relative group"
              )}
            >
              <div className="center gap-6">
                <Image
                  src={e?.image_full}
                  alt={e?.title}
                  width={152}
                  height={152}
                  layout="fixed"
                  className="max-w-[88px] sm:max-w-[152px] min-w-[88px] sm:min-w-[152px]"
                />
                <div>
                  <h3 className="text-[#0D0D0D] dark:text-[#C4C4C4] font-bold text-xs sm:text-base leading-[18px] sm:leading-[24px]">
                    {e?.title}
                  </h3>
                  <p className="text-[#1C1C1C] dark:text-[#B2B2B2] text-[15px] my-[13px] hidden sm:block">
                    {e?.excerpt?.slice(0, 150)}...
                  </p>
                  <div className="center mt-2.5 sm:mt-0">
                    <div className="center gap-[7px] text-[#2D2D2D] dark:text-[#D3D3D3] font-semibold text-xs sm:text-[13px]">
                      <IconWrite className="dark:[&>path]:stroke-[#D3D3D3] hidden sm:inline" />
                      {e?.author}
                    </div>
                    <span className="block w-[4.5px] h-[4.5px] rounded-full bg-[#A1A1A1B2] dark:bg-[#717171B2] mx-3"></span>
                    <div className="center gap-[7px] text-[#2D2D2D] dark:text-[#D3D3D3] font-semibold text-xs sm:text-[13px]">
                      {new Date(e?.last_date)?.toLocaleDateString("fa-IR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                </div>
              </div>
              {i !== data?.length - 1 && (
                <div className="absolute bottom-0 left-2/4 -translate-x-2/4 w-[93%] sm:w-[87%] h-[1px] bg-[#D2D2D2] dark:bg-[#344777]"></div>
              )}
            </Link>
          </li>
        ))}
        <li className="pb-5 sm:pb-10 pt-1.5 sm:pt-5 px-3 sm:px-8">
          <Link
            href="/blog/list"
            title="مشاهده"
            aria-label="مشاهده"
            className="full-center text-[#fff] font-semibold gap-2 sm:gap-2.5 bg-primary w-[124px] sm:w-[152px] h-[39px] sm:h-[49px] rounded-[9px] hover:opacity-80 glass text-sm sm:text-base"
          >
            تمام مطالب
            <IconArrowLeft className="[&>path]:stroke-[#fff] scale-90 sm:scale-100" />
          </Link>
        </li>
      </ul>
    </section>
  );
}

export default ListBlogs;
