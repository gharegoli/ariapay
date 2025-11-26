import dynamic from "next/dynamic";
import { useRef } from "react";
import { Autoplay, Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import dataNewServices from "./data";
import classes from "hooks/classes";
import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import useFetcher from "hooks/useFetcher";
import { getSlug } from "pages/[slug]";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});

function NewServices({ listData = null }) {
  const { get } = useFetcher();
  const { data } = useSWR(listData ? null : "theme-options/service", get);

  const swiperRef = useRef();

  return (
    <section className="container mt-16 sm:mt-32 fade-in">
      <div className="center-between mb-[15px] sm:mb-[42px]">
        <h3 className="text-title text-base sm:text-[25px] font-bold center gap-1.5 sm:gap-[19px]">
          <i className="block rounded-[3px] bg-[#2860E6] w-2.5 h-2.5 sm:w-3.5 sm:h-3.5"></i>
          جدیدترین خدمات آریاپی
        </h3>
        <div className="hidden sm:center gap-2.5">
          <button
            title="قبلی"
            className="full-center bg-[#EAF2FF] dark:bg-[#324A85] w-[37px] h-[37px] rounded-full hover:opacity-80 glass"
          >
            <IconArrowLeft className="[&>path]:stroke-[#525FE1] dark:[&>path]:stroke-[#fff] scale-90 rotate-180" />
          </button>
          <button
            title="بعدی"
            className="full-center bg-[#2860E6] w-[37px] h-[37px] rounded-full hover:opacity-80 glass"
          >
            <IconArrowLeft className="[&>path]:stroke-[#fff] scale-90" />
          </button>
        </div>
      </div>
      <div>
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Autoplay]}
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
              slidesPerView: 1.4,
              spaceBetween: 14,
            },
            455: {
              slidesPerView: 2,
              spaceBetween: 14,
            },
            789: {
              slidesPerView: 2.5,
              spaceBetween: 19,
            },
            967: {
              slidesPerView: 3.5,
              spaceBetween: 19,
            },
            1111: {
              slidesPerView: 4,
              spaceBetween: 19,
            },
          }}
        >
          {(listData || data?.data)?.map((e, i) => (
            <SwiperSlide key={i}>
              <Link
                aria-label="مشاهده"
                href={getSlug(e?.link_service)}
                className={classes(
                  `rounded-md sm:rounded-lg relative h-[133px] sm:h-[175px] group block hover:opacity-80`
                )}
                style={{
                  backgroundColor: e?.color_box,
                }}
              >
                {/* <Image
                  src="/images/shape-lines.webp"
                  alt="shape lines"
                  width={20}
                  height={20}
                  layout="responsive"
                  className="absolute top-0 left-0 opacity-20"
                /> */}
                <div className="absolute top-2 left-2/4 -translate-x-2/4 text-center text-[#fff] text-[33px] sm:text-[35px] font-clash animate-pulse">
                  {e?.title_en}
                </div>
                <div
                  className={classes(
                    "flex items-center justify-end flex-col h-full text-[15px] sm:text-xl text-[#fff] font-bold pb-[18px] z-10 sticky",
                    e?.title === "Paypal" ? "gap-0" : "gap-1.5 sm:gap-3"
                  )}
                >
                  <Image
                    src={e?.icon_service}
                    alt={e?.title_en}
                    width={65}
                    height={66}
                    layout="fixed"
                    className="group-hover:animate-bounce max-w-[49px] sm:max-w-[65px]"
                  />
                  {e?.title_fr}
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default NewServices;
