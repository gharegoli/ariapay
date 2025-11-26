import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef } from "react";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import quotes from "./data";

const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

function ParagraphDay() {
  const swiperRef = useRef();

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

  const getRandomQuotes = () => {
    const shuffledQuotes = quotes.sort(() => 0.5 - Math.random());
    return shuffledQuotes.slice(0, 3);
  };

  const randomQuotes = getRandomQuotes();

  return (
    <section className="-mt-2 shadow-swiper fade-in">
      <Swiper
        ref={swiperRef}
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
            slidesPerView: 1,
            spaceBetween: 7,
          },
        }}
      >
        {randomQuotes?.map((e, i) => (
          <SwiperSlide key={i}>
            <div className="bg-[#fff] dark:bg-[#152C64] rounded-[10px] w-full shadow-[0px_8px_66px_0px_#0000000A] px-3 pt-4 pb-4">
              <div className="center-between">
                <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[17px] font-pinar gap-[9px] center">
                  <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
                  جمله روز
                </div>
                <div className="center gap-2.5 h-11 pl-4">
                  <button
                    title="قبلی"
                    onClick={onPrev}
                    className="hover:opacity-75"
                  >
                    <IconBottom className="-rotate-90 scale-110 [&>path]:stroke-[#3B3B3B] [&>path]:stroke-2 dark:[&>path]:stroke-[#ECECEC]" />
                  </button>
                  <button
                    title="بعدی"
                    onClick={onNext}
                    className="hover:opacity-75"
                  >
                    <IconBottom className="rotate-90 scale-110 [&>path]:stroke-[#3B3B3B] [&>path]:stroke-2 dark:[&>path]:stroke-[#ECECEC]" />
                  </button>
                </div>
              </div>
              <div className="center gap-[11px] text-[#3B3B3B] dark:text-[#ECECEC] text-sm leading-[23px] mt-[21px]">
                <Image
                  src="/images/cama-blue.png"
                  alt="کاما"
                  width={56}
                  height={44}
                  layout="fixed"
                />
                {e?.text}
              </div>
              <div className="text-[#3B3B3B] dark:text-[#ECECEC] text-sm gap-[9px] center mt-[21px]">
                <i className="bg-[#2860E6] h-[3px] w-[37px] rounded-md block"></i>
                {e?.author}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default ParagraphDay;
