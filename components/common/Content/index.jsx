import classes from "hooks/classes";
import dynamic from "next/dynamic";
import { useState } from "react";

const IconView = dynamic(() => import("icons/IconView.svg"), { ssr: false });

function ContentSection({ content = "", title = null }) {
  const [open, setOpen] = useState("700px");

  const handelOpen = () => {
    const long = document.querySelector(".box-long");
    if (open !== "700px") {
      window.scrollTo({
        top: long.offsetTop - 200,
        behavior: "smooth",
      });

      setTimeout(() => {
        setOpen("700px");
      }, 500);
    } else {
      setOpen(long?.offsetHeight + "px");
    }
  };

  return (
    <article className="container mt-10 sm:mt-20 mb-6 sm:mb-10">
      <div className="shadow-[0px_7px_44px_0px_#00000012] rounded-lg bg-[#fff] dark:bg-[#0D1E48] px-4 sm:px-7 py-4 sm:py-5">
        {title && (
          <h1 className="text-title text-lg sm:text-[28px] font-bold mb-2.5 mt-1">
            {title}
          </h1>
        )}
        <div
          className={classes("overflow-hidden")}
          style={{
            maxHeight: open,
          }}
        >
          <div
            className="w-full mainContent box-long"
            key="tagHtml"
            dangerouslySetInnerHTML={{ __html: content }}
          ></div>
        </div>
        <div className="full-center w-full sm:w-fit">
          <button
            className="shadow-[0px_7px_44px_0px_#00000012] w-[120px] sm:w-[145px] h-[35px] sm:h-[43px] rounded-[3px] sm:rounded-[4px] full-center gap-1.5 sm:gap-[9px] bg-[#fff] dark:bg-[#152C64] border border-solid border-[#EBEBEC] dark:border-[#152C64] mt-6 sm:mt-[18px] hover:opacity-80 glass dark:text-[#E6E6E6] text-xs sm:text-base"
            onClick={handelOpen}
          >
            {open === "700px" ? "ادامه مطلب" : "بستن مطلب"}
            <IconView className="dark:[&>*]:stroke-[#E6E6E6] scale-90 sm:scale-100" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ContentSection;
