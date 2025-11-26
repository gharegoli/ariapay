import classes from "hooks/classes";
import dynamic from "next/dynamic";
import Image from "next/image";

const IconCheck = dynamic(
  () => import("components/common/SectionVideoBlue/icons/IconCheck.svg"),
  { ssr: false }
);
const IconPhone = dynamic(
  () => import("components/common/SectionVideoBlue/icons/IconPhone.svg"),
  { ssr: false }
);
const IconSecroty = dynamic(
  () => import("components/common/SectionVideoBlue/icons/IconSecroty.svg"),
  { ssr: false }
);

function SectionVideoBlue({ showBg = false, code }) {
  return (
    <section
      className={classes(
        "mt-16 sm:mt-20 lg:mt-32 max-w-[1324px] sm:px-5 mx-auto mb-20"
      )}
    >
      <div className=" bg-[#2860E6] px-4 sm:px-10 py-7 lg:py-5 min-h-[303px] sm:rounded-lg full-center">
        <div className="center-between w-full gap-y-[25px] sm:gap-y-[80px] gap-x-[121px] flex-col lg:flex-row">
          <div className="w-full lg:w-[49%] flex justify-start flex-col items-start fade-in">
            <div className="text-[18px] text-[#F8F8F8] sm:text-2xl font-bold">
              چرا آریاپی را باید انتخاب کنیم؟
            </div>
            <p className="text-justify text-[#F4F4F4] max-w-[609px] leading-[16px] sm:leading-[25px] mt-3 sm:mt-8 mb-6 text-xs sm:text-base font-normal">
              جهت ثبت سفارش باید وارد حساب کاربری خود شوید.نرخ دلار سایت بر اساس
              نرخ روز دلار محاسبه میشود.جهت هرگونه سوال درمورد خدمات میتوانید از
              مشاوره تلفنی و چت آنلاین سایت استفاده کنید.پرداخت هزینه سرویس از
              طریق .
            </p>
            <div className="flex items-start flex-wrap gap-x-[42px] gap-y-[19px] max-w-[474px]">
              <div className="w-full sm:w-[44%] center gap-3 text-[#FDFDFD] font-bold">
                <IconCheck className="dark:[&>path]:stroke-[#fff]" />
                مناسب ترین تعرفه
              </div>
              <div className="w-full sm:w-[44%] center gap-3 text-[#FDFDFD] font-bold">
                <IconCheck className="dark:[&>path]:stroke-[#fff]" />
                استفاده از کیف پول
              </div>
              <div className="w-full sm:w-[44%] center gap-3 text-[#FDFDFD] font-bold">
                <IconPhone className="dark:[&>path]:stroke-[#fff]" />
                پشتیبانی 24 ساعته
              </div>
              <div className="w-full sm:w-[44%] center gap-3 text-[#FDFDFD] font-bold">
                <IconSecroty className="dark:[&>path]:stroke-[#fff]" />
                ضمانت محرمانگی اطلاعات
              </div>
            </div>
          </div>
          <div
            className={classes(
              "w-full lg:w-[49%] relative flex items-start justify-center lg:justify-end fade-in rounded-lg h-[110%]"
            )}
          >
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

export default SectionVideoBlue;
