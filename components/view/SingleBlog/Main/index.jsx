import dynamic from "next/dynamic";
import Image from "next/image";
import { dataSocial } from "../data";
import Link from "next/link";
import { Error } from "hooks/Toast";

const IconStarOutline = dynamic(
  () => import("components/common/FaqsAndComments/icons/IconStarOutline.svg"),
  { ssr: false }
);
const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });
const IconComment = dynamic(() => import("icons/IconComment.svg"), {
  ssr: false,
});
const IconShare = dynamic(() => import("icons/IconShare.svg"), {
  ssr: false,
});

function Main({ data }) {
  const handelShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "اشتراک مقاله",
          text: data?.title,
          url: window?.location?.href,
        })
        .then(() => {})
        .catch((err) => {});
    } else {
      Error("اشتراک‌گذاری در این مرورگر پشتیبانی نمی‌شود.");
    }
  };

  return (
    <>
      <div className="relative fade-in mb-3">
        <Image
          src={data?.featured_image?.full}
          alt={data?.title}
          width={862}
          height={603}
          layout="fixed"
          className="rounded-[11px] sm:rounded-[30px] min-w-full w-full h-auto"
          loading="eager"
          prefix={true}
        />
        {data?.categories?.length ? (
          <div className="absolute top-4 sm:top-7 right-4 sm:right-7 text-xs sm:text-[18px] text-[#fff] bg-[#1955E5] rounded-[9px] px-[11px] py-[11px] font-semibold">
            {data?.categories[0]?.name}
          </div>
        ) : null}
      </div>
      <div className="center flex-col 2md:hidden gap-3.5 sm:gap-5 mt-7 fade-in">
        <div className="center-between w-full gap-[11px]">
          <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-xs gap-[15px]">
            {data?.meta?.author}
          </div>
          <div className="center gap-[11px]">
            <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-xs gap-1">
              <IconDate className="[&>path]:stroke-[#313131] dark:[&>path]:stroke-[#D8D8D8] scale-75" />
              24 مهر 1402
            </div>
            <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-xs gap-1">
              <IconComment className="[&>path]:stroke-[#313131] dark:[&>path]:stroke-[#D8D8D8] scale-75" />
              2
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-1 w-full">
          {dataSocial?.map((e, i) => (
            <Link
              className="full-center w-[51px] h-[51px] rounded-lg hover:bg-[#eeeeee] dark:hover:bg-[#101f46] hover:shadow-sm"
              key={i}
              href={
                e?.href +
                (typeof window != "undefined" ? window?.location?.href : "")
              }
              aria-label="مشاهده"
              title="مشاهده"
              rel="nofollow"
              target="_blank"
            >
              {e?.icon}
            </Link>
          ))}
          <button
            onClick={handelShare}
            className="full-center w-[51px] h-[51px] rounded-lg hover:bg-[#eeeeee] dark:hover:bg-[#101f46] hover:shadow-sm"
            aria-label="اشتراک گذاری"
            title="اشتراک گذاری"
          >
            <IconShare className="dark:[&>*]:fill-[#658DEC] scale-90 sm:scale-100" />
          </button>
        </div>
      </div>
      <div
        className=" fade-in mainBlog"
        dangerouslySetInnerHTML={{ __html: data?.content }}
      />
      {/* stars  */}
      {/* <div className="mt-14  fade-in">
        <div className="full-center gap-6">
          <i className="block w-full max-w-[104px] sm:max-w-[133px] h-[1px] bg-[#DBDBDB] dark:bg-[#8E8E8E]"></i>
          <div className="text-[#232323] dark:text-[#DFDFDF] text-[19px] sm:text-2xl border border-solid border-[#999999] dark:border-[#CCCCCC] rounded-full full-center sm:w-[60px] w-12 sm:h-[60px] h-12 pt-0.5">
            5
          </div>
          <i className="block w-full max-w-[104px] sm:max-w-[133px] h-[1px] bg-[#DBDBDB] dark:bg-[#8E8E8E]"></i>
        </div>
        <div className="full-center flex-col gap-2.5 sm:gap-[14px] mt-4 sm:mt-[22px]">
          <div className="text-[#212121] dark:text-[#DFDFDF] font-bold text-center text-sm sm:text-base">
            امتیاز مطلب
          </div>
          <div className="center gap-1 sm:gap-2.5">
            <IconStarOutline className="[&>*]:fill-none [&>*]:stroke-[#808080] [&>*]:stroke-1 scale-95" />
            <IconStarOutline />
            <IconStarOutline />
            <IconStarOutline />
            <IconStarOutline />
          </div>
        </div>
      </div> */}
    </>
  );
}

export default Main;
