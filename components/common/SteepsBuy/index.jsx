import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import dataSteeps from "./data";

const IconVideoPlay = dynamic(
  () => import("components/common/SteepsBuy/Icons/IconVideoPlay.svg"),
  {
    ssr: false,
  }
);
const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"));

function SteepsBuy() {
  return (
    <section className="min-h-[340px] md:min-h-[282px] w-[96%] rounded-lg 2md:rounded-none mx-auto 2md:w-full bg-[#3B6BE3] dark:bg-[#0D2050] border-opacity-0 border border-solid border-[#dfdfdf1a] dark:border-opacity-100 mt-16 relative full-center overflow-hidden py-10">
      {/* <Image
        src="/images/shape-lines.webp"
        width={30}
        height={30}
        layout="responsive"
        alt="shape-lines"
        className="absolute top-0 left-0 opacity-[0.06] 2md:opacity-[0.04] pointer-events-none select-none object-cover min-w-full min-h-full scale-[2.5] sm:scale-100"
      /> */}
      <div className="container fade-in">
        <div className="center-between flex-col 2md:flex-row mb-[23px] gap-y-[25px]">
          <h4 className="center flex-col-reverse 2md:flex-row text-[#fff] font-bold text-[21px] sm:text-[26px] gap-2.5">
            راهنمای خرید آریاپی
          </h4>
          <Link
            aria-label="مشاهده"
            href="https://www.aparat.com/v/a733gl8"
            className="full-center text-[#ECECEC] font-semibold w-[212px] rounded-[4px] gap-2.5 sm:gap-3 hover:opacity-85"
            target="_blank"
            rel="nofollow"
          >
            ویدیو معرفی آریاپی
            <IconVideoPlay />
          </Link>
        </div>
        <Swiper
          modules={[Autoplay]}
          pagination={false}
          slidesPerView={"auto"}
          spaceBetween={100}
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
              slidesPerView: 1.15,
              spaceBetween: 9,
            },
            447: {
              slidesPerView: 1.5,
              spaceBetween: 9,
            },
            535: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            785: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1075: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
        >
          {dataSteeps?.map((e, i) => (
            <SwiperSlide key={i}>
              <div className="bg-[#fff] hover:bg-[#2E4ACF] dark:bg-[#1c3167] shadow-[0px_7px_44px_0px_#00000012] rounded-lg w-full min-h-[124px] px-5 py-3.5 group">
                <div className="center-between">
                  {e?.icon}
                  <span className="block full-center text-[17px] font-bold text-[#fff] bg-[#2860E6] group-hover:bg-[#DCDCDC] dark:bg-[#333d77] w-[31px] sm:w-[34px] h-[31px] sm:h-[33px] rounded-full pt-1 group-hover:text-[#514FEE]">
                    {i + 1}
                  </span>
                </div>
                <div className="text-[#323232] dark:text-[#fff] font-bold text-xl 2md:text-xl mt-[17px] group-hover:text-[#F9F9F9]">
                  {e?.title}
                </div>
                <p className="text-[13px] text-[#383838] dark:text-[#ccc] group-hover:text-[#fff] 2md:hidden mt-[17px]">
                  جهت استفاده از این سرویس ابتدا باید در سایت آریاپی ثبت نام
                  کنید.
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SteepsBuy;
