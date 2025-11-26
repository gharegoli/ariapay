import classes from "hooks/classes";
import Image from "next/image";

function SectionText({ data }) {
  return (
    <section
      className={classes(
        "center-between fade-in  gap-x-20 gap-y-[22px] container mt-16",
        data?.reverse ? "flex-col 2md:flex-row-reverse" : "flex-col lg:flex-row"
      )}
    >
      <Image
        src={data?.image}
        alt={data?.title2}
        width={442}
        height={395}
        layout="fixed"
        className="max-w-[253px] min-w-[253px]  sm:max-w-[310px] sm:min-w-[310px] lg:max-w-[442px] lg:min-w-[442px] dark:hidden"
      />
      <Image
        src={data?.imageDark}
        alt={data?.title2}
        width={442}
        height={395}
        layout="fixed"
        className="max-w-[253px] min-w-[253px]  sm:max-w-[310px] sm:min-w-[310px] lg:max-w-[442px] lg:min-w-[442px] hidden dark:block"
      />
      <div>
        <h2 className="text-[#323232] dark:text-[#F0F0F0] font-extrabold leading-[22px] sm:leading-[50px] text-base sm:text-[32px] text-center sm:text-start">
          <strong className="block">{data?.title1}</strong>
          {data?.title2}
        </h2>
        <p className="text-[#383838] dark:text-[#B1B1B1] font-medium text-xs sm:text-[15px] text-justify leading-[25px] mt-4 sm:mt-[31px]">
          در این مقاله سعی کرده ایم به بهترین شکل، آموزش وریفای حساب binance با
          تمام نکات مورد نیاز را برای شما ارائه کنیم و سوال های شما را پاسخ
          دهیم. با این وجود مجموعه آریاپی در تلاش است تا در زمینه باز کردن حساب
          بایننس و باز کردندر این مقاله سعی کرده ایم به بهترین شکل، آموزش وریفای
          حساب binance با تمام نکات مورد نیاز را برای شما ارائه کنیم و سوال های
          شما را پاسخ دهیم. با این وجود مجموعه آریاپی در تلاش است تا در زمینه
          باز کردن حساب بایننس و باز کردندر این مقاله سعی کرده ایم به بهترین
          شکل، آموزش وریفای حساب binance با تمام نکات مورد نیاز را برای شما
          ارائه کنیم و سوال های شما را پاسخ دهیم. با این وجود مجموعه آریاپی در
          تلاش است تا در زمینه باز کردن حساب بایننس و باز کردندر این مقاله سعی
          کرده ایم به بهترین شکل، آموزش وریفای حساب binance با تمام نکات مورد
          نیاز را برای شما ارائه کنیم و سوال های شما را پاسخ دهیم. با این وجود
          مجموعه آریاپی در تلاش است تا در زمینه باز کردن حساب بایننس و باز کردن
        </p>
      </div>
    </section>
  );
}

export default SectionText;
