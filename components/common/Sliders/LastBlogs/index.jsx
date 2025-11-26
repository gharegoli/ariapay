import dynamic from "next/dynamic";
import { useRef } from "react";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import Card from "./Card";
import classes from "hooks/classes";
import useSWR from "swr";
import useFetcher from "hooks/useFetcher";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});

function LastBlogs({
  title = " اخبار و مقالات",
  mt = " mt-16 sm:mt-32",
  category_id = null,
  linkGet = null,
}) {
  const { get } = useFetcher();
  const { data } = useSWR(
    linkGet
      ? linkGet
      : `list/blog?${category_id ? `term_id=${category_id}` : ""}`,
    get
  );
  const swiperRef = useRef();
  const dataList = data?.posts ? data?.posts : data;

  const onNext = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  };

  const onPrev = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  return (
    <section className={classes("container shadow-swiper fade-in", mt)}>
      <div className="center-between">
        <div className="text-[#232121] dark:text-[#EDEDED] font-bold text-base sm:text-[25px] center gap-[9px] sm:gap-[19px]">
          <i className="w-[14px] h-[14px] rounded-[3px] bg-[#2860E6] block"></i>
          {title}
        </div>
        <div className="hidden sm:center gap-6 sm:gap-2.5">
          <button
            title="قبلی"
            className="full-center bg-[#EAF2FF] dark:bg-[#12234D] w-6 sm:w-[37px] h-6 sm:h-[37px] rounded-full hover:opacity-80 glass"
            onClick={onPrev}
          >
            <IconArrowLeft className="[&>path]:stroke-[#525FE1] dark:[&>path]:stroke-[#fff] sm:scale-90 rotate-180 scale-[0.6]" />
          </button>
          <button
            title="بعدی"
            className="full-center bg-[#2860E6] dark:bg-[#1A45AC]  w-6 sm:w-[37px] h-6 sm:h-[37px] rounded-full hover:opacity-80 glass"
            onClick={onNext}
          >
            <IconArrowLeft className="[&>path]:stroke-[#fff] sm:scale-90 scale-[0.6]" />
          </button>
        </div>
      </div>
      <div className="-mt-3 sm:-mt-5">
        <Swiper
          ref={swiperRef}
          modules={[Autoplay]}
          pagination={false}
          slidesPerView={"auto"}
          spaceBetween={30}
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
              spaceBetween: 19,
            },
            555: {
              slidesPerView: 2,
              spaceBetween: 19,
            },
            691: {
              slidesPerView: 2.5,
              spaceBetween: 19,
            },
            873: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1037: {
              slidesPerView: 4,
              spaceBetween: 19,
            },
          }}
        >
          {dataList?.map((e) => (
            <SwiperSlide key={e?.id}>
              <Card data={e} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default LastBlogs;
