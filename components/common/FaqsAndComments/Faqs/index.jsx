import classes from "hooks/classes";
import dynamic from "next/dynamic";
import { useState } from "react";

const IconFaq = dynamic(
  () => import("components/common/FaqsAndComments/icons/IconFaq.svg"),
  { ssr: false }
);
const IconButton = dynamic(
  () => import("components/common/FaqsAndComments/icons/IconButton.svg"),
  { ssr: false }
);
const IconPhone = dynamic(
  () => import("components/common/FaqsAndComments/icons/IconPhone.svg"),
  { ssr: false }
);
function Faqs({ large = false, showHead = true, list }) {
  const [open, setOpen] = useState(null);

  return (
    <div className=" fade-in" id="faqs">
      {showHead && (
        <div
          className={classes(
            large ? "gap-y-6 mb-4 sm:mb-10" : "mb-[25px] sm:mb-14 ",
            "center-between flex-col md:flex-row "
          )}
        >
          <div className="pr-2 ">
            <div className="flex items-center justify-center sm:justify-start text-[#292929] dark:text-[#F8F8F8] font-semibold text-xl sm:text-[23px] gap-2 sm:gap-[9px] mb-[15px] sm:mb-4">
              <IconFaq className="dark:[&>*]:stroke-[#fff] scale-95 sm:scale-100" />
              سوالات متداول کاربران
            </div>
          </div>
          <div className={classes("full-center gap-[26px]")}>
            <div>
              <div className="text-[#292929] dark:text-[#EAEAEA] font-semibold">
                سوال دیگری دارید ؟
              </div>
              {large && (
                <div className="hidden sm:block text-[#292929] dark:text-[#B2B2B2] text-[15px] mt-3.5">
                  ساعت پاسخگویی تلفنی: 9 الی 18 روزهای کاری
                </div>
              )}
            </div>
            <button
              title="تماس"
              className="full-center text-[#fff] font-bold text-sm gap-3 rounded-xl w-[160px] h-12 bg-[#3B6BE3]"
            >
              <IconPhone />
              021284256
            </button>
          </div>
        </div>
      )}
      <ul className={classes(!showHead ? "mt-[34px]" : "")}>
        {list?.map((e, i) => (
          <li
            key={i}
            className="border border-solid border-[#D1CECF] dark:border-[#273862] rounded-lg py-3 xs:py-3.5 sm:py-[25px] px-5 mb-[15px] sm:mb-5 last:mb-0"
          >
            <button
              title="نمایش جواب"
              onClick={() => setOpen((c) => (c === i ? null : i))}
              className={classes(
                "center-between text-[15px] sm:text-[18px] text-[#3E3E3E] font-bold w-full text-start gap-3",
                i === open ? "dark:text-[#DEDEDE]" : "dark:text-[#C4C4C4]",
                large ? open === i && "text-[#3B6BE4] font-extrabold" : ""
              )}
            >
              {e["question-field"]}
              <span
                className={classes(
                  "block w-5 h-5 rounded-[5px] border border-solid border-[#3a6ae38a]  dark:border-[#ffffff8c] full-center",
                  i === open ? "bg-[#8da5e181] dark:bg-[#1e5eff7a]" : "pt-0.5"
                )}
              >
                <IconButton
                  className={classes(
                    i === open ? "rotate-180" : "",
                    "dark:[&>path]:stroke-[#fff]"
                  )}
                />
              </span>
            </button>
            <div
              className={classes(
                "text-[#282828] dark:text-[#EAEAEA] text-justify leading-[22px] sm:leading-[30px] overflow-hidden text-xs sm:text-base",
                open === i
                  ? "max-h-screen mt-[19px] sm:mt-[26px]"
                  : "max-h-0 opacity-0"
              )}
            >
              {e["response-field"]}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Faqs;
