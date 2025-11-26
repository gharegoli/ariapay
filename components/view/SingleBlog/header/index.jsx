import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { dataSocial } from "../data";
import { Error } from "hooks/Toast";

const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });
const IconComment = dynamic(() => import("icons/IconComment.svg"), {
  ssr: false,
});
const IconShare = dynamic(() => import("icons/IconShare.svg"), {
  ssr: false,
});

function Header({ data }) {
  const handelShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "اشتراک مقاله",
          text: data?.title,
          url: window?.location?.href,
        })
        .then(() => {})
        .catch((err) => {
          Error("اشتراک‌گذاری در این مرورگر پشتیبانی نمی‌شود.");
        });
    } else {
      Error("اشتراک‌گذاری در این مرورگر پشتیبانی نمی‌شود.");
    }
  };

  return (
    <header className="container mt-4 sm:mt-8 fade-in">
      <h1 className="text-[#111111] dark:text-[#EEEEEE] font-bold text-xl sm:text-2xl 2md:text-[30px] 2md:leading-[56px] mb-0 sm:mb-[23px]">
        {data?.title}
      </h1>
      <div className="hidden 2md:center gap-10 lg:gap-[152px]">
        <div className="center gap-7">
          <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-[18px] gap-[15px]">
            {/* <Image
              src="/images/tests/avatar2.webp"
              alt="USERNAME"
              width={52}
              height={52}
              layout="fixed"
              className="rounded-full"
            /> */}
            {data?.meta?.author}
          </div>
          <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-[17px] gap-2">
            <IconDate className="[&>path]:stroke-[#313131] dark:[&>path]:stroke-[#D8D8D8]" />

            {new Date(data?.meta?.published)?.toLocaleDateString("fa-IR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-[17px] gap-2">
            <IconComment className="[&>path]:stroke-[#313131] dark:[&>path]:stroke-[#D8D8D8]" />
            {data?.meta?.comment_count}
          </div>
        </div>
        <div className="center gap-4">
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
            <IconShare className="dark:[&>*]:fill-[#658DEC]" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
