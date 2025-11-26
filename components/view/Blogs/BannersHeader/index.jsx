import useFetcher from "hooks/useFetcher";
import Card from "./Card";
import useSWR from "swr";
import { Swiper, SwiperSlide } from "swiper/react";
import { useRef } from "react";
import { Autoplay } from "swiper";

function BannersHeader({ banners }) {
  const swiperRef = useRef();

  return (
    <header className="container mt-4 md:mt-8 fade-in">
      {/* <div className="grid grid-cols-12 gap-[18px] lg:h-[588px]">
        <div className="col-span-12 lg:col-span-5 lg:h-full">
          <div className="grid grid-cols-12 h-[460px] md:h-[230px] lg:h-full gap-[18px]">
            <div className="col-span-12 md:col-span-6 lg:col-span-12 h-[230px]lg:h-full">
              <Card
                data={{
                  ...banners?.posts[0],
                  size: "small",
                }}
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-12 h-[230px]lg:h-full">
              <Card
                data={{
                  ...banners?.posts[1],
                  size: "small",
                }}
              />
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:h-full h-[230px] md:h-[350px] 2md:h-[588px]">
          <Card data={banners?.posts[2]} />
        </div>
      </div> */}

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
            slidesPerView: 1.1,
            spaceBetween: 19,
          },
          560: {
            slidesPerView: 1.5,
            spaceBetween: 19,
          },
          1000: {
            slidesPerView: 2,
            spaceBetween: 19,
          },
        }}
      >
        {banners?.posts?.map((e, i) => (
          <SwiperSlide key={i}>
            <Card data={e} />
          </SwiperSlide>
        ))}
      </Swiper>
    </header>
  );
}

export default BannersHeader;
