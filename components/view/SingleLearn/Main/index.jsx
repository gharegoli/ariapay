import dynamic from "next/dynamic";
import Image from "next/image";

const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });
const IconCluck = dynamic(() => import("icons/IconCluck.svg"), { ssr: false });

function estimateReadingTime(text) {
  if (!text) return null;

  const wordsPerMinute = 250;
  const words = text.split(/\s+/).filter((word) => word.length > 0).length;
  const minutes = Math.ceil(words / wordsPerMinute);

  if (minutes < 1) {
    return "کمتر از یک دقیقه";
  }

  return `${minutes} دقیقه`;
}

function Main({ data }) {
  return (
    <div className="sm:bg-[#fff] sm:dark:bg-[#0D2050] sm:shadow-[0px_8px_66px_0px_#0000000A] rounded-[10px] sm:py-[30px] sm:px-[18px]">
      <div className="fade-in center-between bg-[#F5F5F5] sm:bg-[#F3F7FF] dark:bg-opacity-0 w-full h-[43px] sm:h-[62px] rounded-[10px] px-2 sm:px-2.5">
        <div className="full-center text-[#FFFFFF] bg-[#2860E6] h-[34px] sm:h-[43px] rounded-lg text-[10px] sm:text-base px-3.5">
          {data?.categories?.length ? data?.categories[0]?.name : "آموزش"}
        </div>
        <div className="center gap-[9px] sm:gap-5 opacity-80">
          <div className="center text-[#222222] dark:text-[#FFFFFF] text-xs sm:text-sm gap-[4px] sm:gap-1.5">
            <IconCluck className="dark:[&>path]:stroke-[#fff] scale-90 sm:scale-100" />
            {estimateReadingTime(data?.content)}
          </div>
          <div className="center text-[#222222] dark:text-[#FFFFFF] text-xs sm:text-sm gap-[4px] sm:gap-1.5">
            <IconDate className="[&>path]:stroke-[#2860E6] dark:[&>path]:stroke-[#fff] scale-90 sm:scale-100" />
            {new Date(data?.meta?.published)?.toLocaleDateString("fa-IR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
      </div>
      <h1 className="fade-in text-[#3B3B3B] dark:text-[#fff] font-semibold text-base sm:text-[25px] mt-3 sm:mt-6 sm:border-b border-solid border-[#D1D1D1] dark:border-[#454545] pb-3.5 mb-1 sm:mb-6 border-b-0">
        {data?.title}
      </h1>
      <Image
        src={data?.featured_image?.full}
        alt={data?.title}
        width={931}
        height={523}
        layout="responsive"
        className="fade-in rounded-lg sm:rounded-xl md:rounded-[21px] mb-5 min-w-full w-full h-auto"
        priority={true}
        loading="eager"
      />
      <div
        className="mainBlog"
        dangerouslySetInnerHTML={{ __html: data?.content }}
      />
    </div>
  );
}

export default Main;
