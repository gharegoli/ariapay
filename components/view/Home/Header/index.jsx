import classes from "hooks/classes";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"));
const IconFaq = dynamic(() => import("icons/IconFaq.svg"));

function Header({ sliderData }) {
  const swiperRef = useRef();
  const intervalRef = useRef();
  const [progress, setProgress] = useState(0);
  const [indexActive, setIndexActive] = useState(0);

  const background_color = sliderData?.data[indexActive]?.background_color;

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

  const delay = 5000; // زمان بین اسلایدها
  const steps = 50; // تعداد مراحل پیشرفت
  const increment = 100 / steps; // درصد پیشرفت در هر گام

  const startProgress = () => {
    let currentProgress = 0;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + increment;
        if (newProgress >= 100) {
          clearInterval(intervalRef.current);
          return 100; // نرسیدن بالاتر از 100
        }
        return newProgress;
      });
    }, delay / steps); // زمان برای هر گام
  };

  const handleSlideChange = (swiper) => {
    setProgress(0); // ریست کردن progress هر بار که اسلاید تغییر می‌کند
    startProgress(); // شروع مجدد تایمر
    setIndexActive(swiper?.activeIndex);
  };

  useEffect(() => {
    startProgress(); // شروع تایمر بارگذاری پیشرفت در بار اول

    return () => clearInterval(intervalRef.current); // پاک کردن تایمر در زمان پاک کردن کامپوننت
  }, []);

  return (
    <header
      style={{ backgroundColor: background_color }}
      className="container-pagination relative overflow-hidden"
    >
      {/* <Image
        src="/images/shape-lines.webp"
        alt="shape-bg"
        layout="responsive"
        width={300}
        height={200}
        className="absolute top-0 left-0 opacity-5 dark:opacity-[0.02]"
        loading="eager"
      /> */}
      <div className="relative">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Autoplay]}
          pagination={{
            clickable: true,
          }}
          slidesPerView={"auto"}
          spaceBetween={50}
          navigation={false}
          slidesPerGroup={1}
          loop={false}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          centeredSlides={true}
          centerInsufficientSlides={false}
          centeredSlidesBounds={false}
          dir="rtl"
          speed={500}
          onSlideChange={handleSlideChange}
        >
          {sliderData?.data?.map((e, i) => (
            <SwiperSlide key={i}>
              <div className="max-w-[1340px] px-5 sm:px-8 md:px-10 lg:px-[84px] mx-auto center-between min-h-[527px] w-full flex-col-reverse 2md:flex-row py-10 gap-0 sm:gap-[36px] fade-in">
                <div className="sticky z-10 pb-8 lg:pb-0">
                  <div className="text-[23px] sm:text-[22px] md:text-[25px] text-center sm:text-justify text-[#fff] font-semibold w-full max-w-[609px] block leading-[50px]">
                    {e?.title}
                  </div>
                  <p className="text-[11px] sm:text-[15px] leading-[26px] text-[#fff] my-[14px] sm:mt-[7px] mb-[33px] max-w-[657px] text-center sm:text-start">
                    {e?.description}
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-[22px]">
                    <Link
                      href={e?.link}
                      title="ثبت سفارش"
                      className="hover:opacity-80 glass full-center text-[#131313] gap-1 sm:gap-2.5 rounded-[9px] sm:rounded-[4px] w-[127px] sm:w-[160px] h-12 bg-[#FEFEFE] text-sm sm:text-base"
                    >
                      ثبت سفارش
                      <IconArrowLeft className="scale-90 sm:scale-100" />
                    </Link>
                  </div>
                </div>
                <Image
                  src={e?.image?.url}
                  alt={e?.image?.alt}
                  width={e?.image?.width || 441}
                  height={e?.image?.height || 419}
                  layout="fixed"
                  priority={true}
                  loading="eager"
                  sizes="(max-width: 560px) 70vw, (max-width: 909px) 50vw, 20vw"
                  className="max-w-[300px] sm:max-w-[441px]"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* line time  */}
      <div
        className={classes(
          " h-1.5 rounded-[11px] bg-gradient-to-r from-white to-[#FFFFFF00] dark:from-[#3C68D3] dark:to-[#3C68D300] absolute bottom-0 right-0 translate-y-[0%]"
          // styles?.timeLine
        )}
        style={{
          width: progress + "%",
          transition: "0.2s ease",
        }}
        id="progress-time"
      ></div>
    </header>
  );
}

export default Header;
