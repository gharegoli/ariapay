import dynamic from "next/dynamic";
import classes from "hooks/classes";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";
import Card from "components/common/Sliders/LastBlogs/Card";
import useSWR from "swr";
import useFetcher from "hooks/useFetcher";
import { useRouter } from "next/router";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});

function SliderBlogsCategory({ categoryList }) {
  const { asPath } = useRouter();
  const { get } = useFetcher();
  const swiperRef = useRef();
  const [catActive, setCatActive] = useState(0);
  const { data } = useSWR(
    `list/blog${catActive ? `?term_id=${catActive}` : ""}`,
    get
  );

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

  useEffect(() => {
    if (categoryList) {
      setCatActive(categoryList[0]?.id);
    }
  }, [categoryList]);

  useEffect(() => {
    if (asPath?.includes("#category=")) {
      const category = asPath?.split("#category=");
      console.log("category=>", category);
      setCatActive(Number(category[1]));
    }
  }, [asPath]);

  return (
    <section
      className="container mt-10 shadow-swiper fade-in"
      id="category-slider"
    >
      <h3 className="text-title text-base sm:text-[25px] font-bold center gap-1.5 sm:gap-[19px] mb-4 sm:mb-6 md:mb-[30px]">
        <i className="block rounded-[3px] bg-[#2860E6] w-2.5 h-2.5 sm:w-3.5 sm:h-3.5"></i>
        مقالات بر اساس دسته بندی
      </h3>
      <div className="center-between">
        <div className="center shadow-[0px_7px_44px_0px_#00000012] bg-[#fff] dark:bg-[#10214B] rounded-[9px] px-[15px] h-[63px] gap-2.5 sm:gap-4 overflow-auto none-scroll">
          {categoryList?.map((e, i) => (
            <button
              onClick={() => setCatActive(e?.id)}
              key={e?.id}
              className={classes(
                e?.id === catActive
                  ? "text-[#fff] bg-[#1955E5] dark:bg-[#1A45AC]"
                  : "text-[#555555] hover:bg-[#f5f5f5] dark:text-[#E5E5E5] dark:hover:bg-[#112e74]",
                "px-[14px] py-[8px] rounded-[9px] font-bold text-sm 2md:text-[17px] min-w-max"
              )}
            >
              {e?.name}
            </button>
          ))}
        </div>
        <div className="hidden md:center gap-2.5">
          <button
            title="قبلی"
            className="full-center bg-[#EAF2FF] dark:bg-[#12234D] w-[37px] h-[37px] rounded-full hover:opacity-80 glass"
            onClick={onPrev}
          >
            <IconArrowLeft className="[&>path]:stroke-[#525FE1] dark:[&>path]:stroke-[#fff] scale-90 rotate-180" />
          </button>
          <button
            title="بعدی"
            className="full-center bg-[#2860E6] w-[37px] h-[37px] rounded-full hover:opacity-80 glass"
            onClick={onNext}
          >
            <IconArrowLeft className="[&>path]:stroke-[#fff] scale-90" />
          </button>
        </div>
      </div>
      <div className="-mt-4">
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
              spaceBetween: 30,
            },
          }}
        >
          {data?.posts?.map((e, i) => (
            <SwiperSlide key={i}>
              <Card data={e} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SliderBlogsCategory;
