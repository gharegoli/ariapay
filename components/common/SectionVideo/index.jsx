import classes from "hooks/classes";
import dynamic from "next/dynamic";
import Image from "next/image";

const IconCheck = dynamic(
  () => import("components/common/SectionVideo/icons/IconCheck.svg"),
  { ssr: false }
);
const IconPhone = dynamic(
  () => import("components/common/SectionVideo/icons/IconPhone.svg"),
  { ssr: false }
);
const IconSecroty = dynamic(
  () => import("components/common/SectionVideo/icons/IconSecroty.svg"),
  { ssr: false }
);

function SectionVideo({ showBg = false, code = null }) {
  return (
    <section
      className={classes(
        showBg
          ? "shadow-[0px_7px_44px_0px_#00000012] bg-[#fff] dark:bg-[#0D2050] min-h-[425px] full-center py-6 lg:pt-0"
          : "",
        "mt-16 sm:mt-20 lg:mt-32"
      )}
    >
      <div className="container">
        <div className="center-between gap-y-[48px] sm:gap-y-[80px] gap-x-[121px] flex-col lg:flex-row">
          <div className="w-full lg:w-[49%] flex justify-start flex-col items-start fade-in">
            <div className="text-text text-[18px] sm:text-2xl font-bold">
              چرا آریاپی را باید انتخاب کنیم؟
            </div>
            <p className="text-justify text-[#373737] dark:text-[#BFBFBF] max-w-[609px] leading-[16px] sm:leading-[25px] mt-3 sm:mt-8 mb-6 text-xs sm:text-base">
              با آریاپی می توانید پرداخت های امنی را تجربه کنید. کارمزد هایی که
              توسط این مجموعه دریافت می شود بسیار کمتر از سایر همکاران بوده و می
              توانید در سریعترین زمان ممکن تمامی پرداخت های ارزی خود را انجام
              دهید. این کار را با کمترین کارمزد ممکن صورت می گیرد.
            </p>
            <div className="flex items-start flex-wrap gap-x-[42px] gap-y-[19px] max-w-[474px]">
              <div className="w-full sm:w-[44%] center gap-3 text-[#3A3A3A] dark:text-[#AEAEAE] font-bold">
                <IconCheck className="dark:[&>path]:stroke-[#fff]" />
                مناسب ترین تعرفه
              </div>
              <div className="w-full sm:w-[44%] center gap-3 text-[#3A3A3A] dark:text-[#AEAEAE] font-bold">
                <IconCheck className="dark:[&>path]:stroke-[#fff]" />
                استفاده از کیف پول
              </div>
              <div className="w-full sm:w-[44%] center gap-3 text-[#3A3A3A] dark:text-[#AEAEAE] font-bold">
                <IconPhone className="dark:[&>path]:stroke-[#fff]" />
                پشتیبانی 24 ساعته
              </div>
              <div className="w-full sm:w-[44%] center gap-3 text-[#3A3A3A] dark:text-[#AEAEAE] font-bold">
                <IconSecroty className="dark:[&>path]:stroke-[#fff]" />
                ضمانت محرمانگی اطلاعات
              </div>
            </div>
          </div>
          <div
            className={classes(
              "w-full lg:w-[49%] relative flex items-start justify-center fade-in bg-primary rounded-lg h-[110%]",
              showBg ? "mt-1 sm:mt-12" : ""
            )}
          >
            {/* <div className="absolute top-0 left-0 rounded-lg w-full lg:max-w-[554px] h-[200px] xs:h-[190px] sm:h-[340px] md:h-[410px] 2md:h-[480px] lg:h-[215px] xl:h-[317px] bg-primary overflow-hidden z-0"></div> */}
            {!code && (
              <Image
                src="/images/tests/cover-video.webp"
                alt=" چرا آریاپی را باید انتخاب کنیم؟"
                layout="fixed"
                width={506}
                height={287}
                className="sticky z-10 -translate-y-5 sm:-translate-y-11 rounded-2xl shadow-[0px_8.76px_55.06px_0px_#00000012] h-auto max-w-[92%] w-[92%] max-h-[282px] object-cover"
              />
            )}
            {code && (
              <div
                className="sticky z-10 -translate-y-5 sm:-translate-y-11 rounded-2xl shadow-[0px_8.76px_55.06px_0px_#00000012] h-auto max-w-[92%] w-[92%] max-h-[282px] object-cover video-section"
                dangerouslySetInnerHTML={{ __html: code }}
              ></div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SectionVideo;
