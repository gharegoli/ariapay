import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });
const IconPlay = dynamic(() => import("icons/IconPlay.svg"), { ssr: false });

function LastVideos() {
  return (
    <section className="container mt-8 sm:mt-16 shadow-swiper fade-in">
      <div className="text-[#232121] dark:text-[#EDEDED] font-bold text-base sm:text-[25px] center gap-[9px] sm:gap-[19px] lg:mb-8">
        <i className="w-[14px] h-[14px] rounded-[3px] bg-[#2860E6] block"></i>
        جدیدترین ویدیو ها
      </div>
      {/* in large  */}
      <div className=" hidden lg:grid grid-cols-12 gap-[32px] bg-[#fff] dark:bg-[#0D2050] shadow-[0px_7px_44px_0px_#00000012] py-4 xl:py-8 pr-2 xl:pr-6 pl-6 xl:pl-14 rounded-[10px]">
        <div className="col-span-6 xl:col-span-5">
          <ul>
            {[1, 2, 3, 4, 5]?.map((e, i) => (
              <li key={i} className="mb-[26px] last:mb-0">
                <Link
                  className="center gap-[25px] px-4 py-3 rounded-[5px] hover:bg-[#E8EFFF] dark:hover:bg-[#162959] max-w-[482px] hover:shadow-[0px_7px_44px_0px_#00000012] group"
                  href="/blog/slug"
                >
                  <div className="relative">
                    <Image
                      src="/images/tests/Rectangle 4369.webp"
                      alt="TITLE"
                      width={103}
                      height={103}
                      layout="fixed"
                      className="min-w-[103px]"
                    />
                  </div>
                  <div>
                    <div className="text-[#0D0D0D] font-bold text-base leading-[24px] dark:text-[#C5C5C5]">
                      افتتاح حساب پی پال و چالش های پیش روی شما برای خرید اکانت
                      پی پال در آریاپی چگونه خواهد بود؟
                    </div>
                    <div className="text-[#2D2D2D]  dark:text-[#D3D3D3] font-semibold text-[13px] mt-[13px]">
                      24 مهر 1402
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-6 xl:col-span-7 flex items-start justify-end pt-4">
          <Link
            href="/blog/slug"
            className="w-full max-w-[648px] hover:opacity-80 group"
          >
            <div className="relative overflow-hidden rounded-[30px]">
              <Image
                src="/images/tests/telegram.webp"
                alt="TITLE_VIDEO"
                width={648}
                height={404}
                layout="fixed"
                className="rounded-[30px] max-h-[404px] object-cover group-hover:grayscale-[0.5]"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-[#0000003b]"></div>
              <div className="absolute left-2/4 top-2/4 bg-[#E8EFFF] dark:bg-[#21325D] full-center w-[80px] h-[76px] rounded-3xl border-[10px] border-solid border-[#ffffffc5] dark:border-[#38476b] -translate-x-2/4 -translate-y-2/4 group-hover:scale-105">
                <IconPlay />
              </div>
            </div>
            <div className="text-[#0D0D0D] dark:text-[#E1E1E1] font-bold text-[21px] leading-[32px] my-7">
              افتتاح حساب پی پال و چالش های پیش روی شما برای خرید اکانت پی پال
              در آریاپی چگونه خواهد بود؟
            </div>
            <div className="text-[#1C1C1C] dark:text-[#E0E0E0] text-[15px] leading-[25px] max-w-[600px] mb-[33px]">
              با خرید تلگرام پرمیوم بسیاری از محدودیت‌ها حذف و به دنبال آن
              قابلیت‌های جدید و کاربردی در اختیار خریداران اشتراک پرمیوم تلگرام
              قرار گرفته است.با خرید تلگرام پرمیوم بسیاری از محدودیت‌ها حذف و به
              دنبال آن قابلیت‌های جدید و کاربردی در اختیار خریداران اشتراک
              پرمیوم تلگرام قرار گرفته است.با خرید تلگرام پرمیوم بسیاری از
              محدودیت‌ها
            </div>
            <div className="center gap-7">
              <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-[18px] gap-[15px]">
                <Image
                  src="/images/tests/avatar2.webp"
                  alt="USERNAME"
                  width={52}
                  height={52}
                  layout="fixed"
                  className="rounded-full"
                />
                علی حسینی
              </div>
              <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-[17px] gap-[15px]">
                <IconDate className="[&>path]:stroke-[#313131] dark:[&>path]:stroke-[#D8D8D8]" />
                24 مهر 1402
              </div>
            </div>
          </Link>
        </div>
      </div>
      {/* in mobile  */}
      <div className="-mt-3 sm:mt-0 lg:hidden">
        <Swiper
          modules={[Autoplay]}
          pagination={false}
          slidesPerView={"auto"}
          spaceBetween={19}
          navigation={false}
          slidesPerGroup={1}
          loop={false}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          centeredSlides={false}
          centerInsufficientSlides={false}
          centeredSlidesBounds={false}
          dir="rtl"
          speed={1100}
          breakpoints={{
            0: {
              slidesPerView: 1.3,
              spaceBetween: 14,
            },
            567: {
              slidesPerView: 2,
              spaceBetween: 14,
            },
            789: {
              slidesPerView: 2.5,
              spaceBetween: 19,
            },
            967: {
              slidesPerView: 3,
              spaceBetween: 19,
            },
            1111: {
              slidesPerView: 4,
              spaceBetween: 19,
            },
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7]?.map((e, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white rounded-[9px] w-full shadow-[0px_7px_44px_0px_#00000012] px-2.5 py-3.5">
                <Image
                  src="/images/tests/telegram.webp"
                  alt="title"
                  width={100}
                  height={100}
                  layout="responsive"
                  className="rounded-2xl"
                />
                <div className="text-[#0D0D0D] dark:text-[#fff] font-bold text-xs leading-[19px] mt-[19px] mb-4">
                  افتتاح حساب پی پال و چالش های پیش روی شما برای خرید اکانت پی
                  پال در آریاپی چگونه خواهد بود؟
                </div>
                <div className="center gap-4">
                  <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-[11px] gap-2.5">
                    <Image
                      src="/images/tests/avatar2.webp"
                      alt="USERNAME"
                      width={36}
                      height={36}
                      layout="fixed"
                      className="rounded-full"
                    />
                    علی حسینی
                  </div>
                  <div className="center text-[#313131] dark:text-[#D8D8D8] font-bold text-[11px]">
                    24 مهر 1402
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default LastVideos;
