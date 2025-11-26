import dynamic from "next/dynamic";
import Image from "next/image";
import classes from "hooks/classes";
import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useRef, useState } from "react";
import { Autoplay } from "swiper";
import dataSlider from "./data";
import Link from "next/link";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"));

function ServicesSlider() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const swiperRef = useRef();
  const intervalRef = useRef();

  const delay = 5000;
  const steps = 50;
  const increment = 100 / steps;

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
    setSlideIndex(swiper?.realIndex);
    setProgress(0); // ریست کردن progress هر بار که اسلاید تغییر می‌کند
    startProgress(); // شروع مجدد تایمر
  };

  useEffect(() => {
    startProgress(); // شروع تایمر بارگذاری پیشرفت در بار اول

    return () => clearInterval(intervalRef.current); // پاک کردن تایمر در زمان پاک کردن کامپوننت
  }, []);

  const goSlide = (indexGo) => {
    swiperRef?.current?.swiper?.slideTo(indexGo);
  };

  return (
    <section className="mt-24 lg:mt-24 container">
      <div className="full-center lg:hidden bg-[#fff] dark:bg-[#0D2050] rounded-lg py-[7px] sm:py-[11px] px-3 sm:px-[21px] gap-[3px] sm:gap-[26px] translate-y-2/4 mb-6 md:mb-10 overflow-auto none-scroll w-fit -mt-3 z-10 sticky">
        <button
          title=" نقد کردن درآمد ارزی"
          onClick={() => goSlide(0)}
          className={classes(
            "px-2 sm:px-4 rounded-lg full-center h-[42px] text-[11px] sm:text-sm w-max hover:opacity-80 relative overflow-hidden",

            slideIndex === 0
              ? "bg-primaryLight text-primary dark:bg-[#214292] dark:text-[#fff]"
              : "text-[#1B1B1B]  dark:text-[#CCCCCC]"
          )}
        >
          نقد کردن درآمد ارزی
          {slideIndex === 0 && (
            <span
              className={classes(
                " block h-[3px] rounded-[11px] bg-gradient-to-r from-[#2860E6] to-[#2860E600] dark:from-[#2860E6] dark:to-[#2860E600] absolute bottom-0 right-0 translate-y-[0%]"
                // styles?.timeLine
              )}
              style={{
                width: progress + "%",
                transition: "0.2s ease",
              }}
              id="progress-time"
            ></span>
          )}
        </button>
        <button
          title="پرداخت در سایت های خارجی"
          onClick={() => goSlide(1)}
          className={classes(
            "px-2 sm:px-4 rounded-lg full-center h-[42px] text-[11px] sm:text-sm w-max hover:opacity-80 relative overflow-hidden",

            slideIndex === 1
              ? "bg-primaryLight text-primary dark:bg-[#214292] dark:text-[#fff]"
              : "text-[#1B1B1B]  dark:text-[#CCCCCC]"
          )}
        >
          پرداخت در سایت های خارجی
          {slideIndex === 1 && (
            <span
              className={classes(
                " block h-[3px] rounded-[11px] bg-gradient-to-r from-[#2860E6] to-[#2860E600] dark:from-[#2860E6] dark:to-[#2860E600] absolute bottom-0 right-0 translate-y-[0%]"
                // styles?.timeLine
              )}
              style={{
                width: progress + "%",
                transition: "0.2s ease",
              }}
              id="progress-time"
            ></span>
          )}
        </button>
        <button
          title="  خدمات حواله ارزی"
          onClick={() => goSlide(2)}
          className={classes(
            "px-2 sm:px-4 rounded-lg full-center h-[42px] text-[11px] sm:text-sm w-max hover:opacity-80 relative overflow-hidden",

            slideIndex === 2
              ? "bg-primaryLight text-primary dark:bg-[#214292] dark:text-[#fff]"
              : "text-[#1B1B1B]  dark:text-[#CCCCCC]"
          )}
        >
          خدمات حواله ارزی
          {slideIndex === 2 && (
            <span
              className={classes(
                " block h-[3px] rounded-[11px] bg-gradient-to-r from-[#2860E6] to-[#2860E600] dark:from-[#2860E6] dark:to-[#2860E600] absolute bottom-0 right-0 translate-y-[0%]"
                // styles?.timeLine
              )}
              style={{
                width: progress + "%",
                transition: "0.2s ease",
              }}
              id="progress-time"
            ></span>
          )}
        </button>
      </div>
      <div className="relative">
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
          onSlideChange={handleSlideChange}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
          }}
          className="swiper-slider-new-services"
        >
          {dataSlider?.map((e, i) => (
            <SwiperSlide key={i}>
              <div className="rounded-lg sm:rounded-xl w-full h-[715px] sm:h-[720px] lg:h-[485px] mt-10 sm:mt-12 lg:mt-0 relative flex items-end lg:items-center justify-center bg-primary dark:bg-[#0D2050] border-opacity-0 border border-solid border-[#dfdfdf1a] dark:border-opacity-100">
                {/* <Image
                src="/images/shape-lines.webp"
                alt="shape-line"
                layout="responsive"
                width={300}
                height={200}
                className="absolute top-0 left-0 opacity-[0.03] max-h-full object-cover select-none pointer-events-none"
                objectFit="cover"
              /> */}

                <div className="center-between flex-col-reverse lg:flex-row px-5 sm:px-8 md:px-14 fade-in w-full">
                  <div>
                    <h4 className="text-[#fff] text-xl sm:text-[30px] font-bold mt-6 sm:mt-0">
                      {e?.title}
                    </h4>
                    <p className="text-[#fff] text-[13px] sm:text-[15px] max-w-[567px] text-justify mb-[26px] sm:mb-[43px] mt-[26px] leading-[25px]">
                      {e?.des}
                    </p>
                    <Link
                      href={"https://panel.ariapay.me/user/login"}
                      aria-label={e?.title}
                      title="ثبت سفارش"
                      className="hover:opacity-80 full-center text-[#131313] gap-1 sm:gap-2.5 rounded-[9px] sm:rounded-[4px] w-[127px] sm:w-[160px] h-12 bg-[#FEFEFE] text-sm sm:text-base mb-5"
                      rel="nofollow"
                      target="_blank"
                    >
                      ثبت سفارش
                      <IconArrowLeft />
                    </Link>
                  </div>
                  <Image
                    src={e?.image}
                    alt={e?.title}
                    width={400}
                    height={400}
                    layout="fixed"
                    className="max-w-[260px] md:max-w-[400px] object-cover md:mb-8"
                    property={true}
                    prefix={true}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* buttons  */}
        <div className="hidden lg:full-center absolute bottom-0 left-2/4 -translate-x-2/4 bg-[#fff] dark:bg-[#0D2050] border-opacity-0 border border-solid border-[#dfdfdf1a] dark:border-opacity-100 rounded-lg py-[11px] px-[21px] gap-[26px] translate-y-2/4 z-10">
          <button
            title=" نقد کردن درآمد ارزی"
            onClick={() => goSlide(0)}
            className={classes(
              "px-4 rounded-lg full-center h-[72px] text-[19px] w-max hover:opacity-80 relative overflow-hidden",
              slideIndex === 0
                ? "bg-primaryLight text-primary dark:bg-[#214292] dark:text-[#fff]"
                : "text-[#1B1B1B]  dark:text-[#CCCCCC]"
            )}
          >
            نقد کردن درآمد ارزی
            {slideIndex === 0 && (
              <span
                className={classes(
                  " block h-[5px] rounded-[11px] bg-gradient-to-r from-[#2860E6] to-[#2860E600] dark:from-[#2860E6] dark:to-[#2860E600] absolute bottom-0 right-0 translate-y-[0%]"
                  // styles?.timeLine
                )}
                style={{
                  width: progress + "%",
                  transition: "0.2s ease",
                }}
                id="progress-time"
              ></span>
            )}
          </button>
          <button
            title=" پرداخت در سایت های خارجی"
            onClick={() => goSlide(1)}
            className={classes(
              "px-4 rounded-lg full-center h-[72px] text-[19px] w-max hover:opacity-80 relative overflow-hidden",
              slideIndex === 1
                ? "bg-primaryLight text-primary dark:bg-[#214292] dark:text-[#fff]"
                : "text-[#1B1B1B]  dark:text-[#CCCCCC]"
            )}
          >
            پرداخت در سایت های خارجی
            {slideIndex === 1 && (
              <span
                className={classes(
                  " block h-[5px] rounded-[11px] bg-gradient-to-r from-[#2860E6] to-[#2860E600] dark:from-[#2860E6] dark:to-[#2860E600] absolute bottom-0 right-0 translate-y-[0%]"
                  // styles?.timeLine
                )}
                style={{
                  width: progress + "%",
                  transition: "0.2s ease",
                }}
                id="progress-time"
              ></span>
            )}
          </button>
          <button
            title="خدمات حواله ارزی"
            onClick={() => goSlide(2)}
            className={classes(
              "px-4 rounded-lg full-center h-[72px] text-[19px] w-max hover:opacity-80 relative overflow-hidden",
              slideIndex === 2
                ? "bg-primaryLight text-primary dark:bg-[#214292] dark:text-[#fff]"
                : "text-[#1B1B1B]  dark:text-[#CCCCCC]"
            )}
          >
            خدمات حواله ارزی
            {slideIndex === 2 && (
              <span
                className={classes(
                  " block h-[5px] rounded-[11px] bg-gradient-to-r from-[#2860E6] to-[#2860E600] dark:from-[#2860E6] dark:to-[#2860E600] absolute bottom-0 right-0 translate-y-[0%]"
                  // styles?.timeLine
                )}
                style={{
                  width: progress + "%",
                  transition: "0.2s ease",
                }}
                id="progress-time"
              ></span>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ServicesSlider;
