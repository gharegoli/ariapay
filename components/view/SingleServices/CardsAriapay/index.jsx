import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { dataCardAriapay } from "../data";

function CardsAriapay() {
  return (
    <section className="fade-in sticky z-1 max-w-[1319px] sm:px-5 mx-auto mt-0 sm:mt-3 md:mt-10 full-center">
      <div className="w-full">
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
              slidesPerView: 1.8,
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
          {dataCardAriapay?.map((e, i) => (
            <SwiperSlide key={i}>
              <div className="full-center w-full flex-col">
                <span className="scale-90 sm:scale-100">{e?.icon}</span>
                <div className="text-[15px] sm:text-xl font-bold text-[#323232] dark:text-[#fff] text-center mt-2 sm:mt-[14px] mb-[5px] sm:mb-[7px]">
                  {e?.text}
                </div>
                <p className="text-[#252525] dark:text-[#D7D7D7] text-[10px] sm:text-[13px] font-semibold sm:leading-[22px] text-center max-w-[193px] sm:max-w-[257px]">
                  {e?.des}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default CardsAriapay;
