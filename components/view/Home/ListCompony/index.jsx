import Image from "next/image";
import { Autoplay, Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

function ListCompony() {
  return (
    <section className="bg-white-100 dark:bg-dark-11 py-4 flex items-center justify-center section-compony-list swiper-compony-list mb-6 sm:mb-24 fade-in mt-14">
      <div className="grid grid-cols-12 compony-list relative">
        <div className="absolute top-0 h-full z-10 bg-primary flex items-center justify-center marque-compony-list-circle">
          آریاپی
        </div>
        <div className="col-span-6 relative group" dir="ltr">
          <div className="absolute top-0 right-0 h-full w-20 z-10 left-bg select-none pointer-events-none"></div>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            pagination={false}
            slidesPerView={"auto"}
            spaceBetween={0}
            navigation={false}
            loop={true}
            allowTouchMove={false}
            autoplay={{
              delay: 0,
              disableOnInteraction: true,
              reverseDirection: true,
            }}
            centeredSlides={true}
            centerInsufficientSlides={false}
            centeredSlidesBounds={false}
            dir="rtl"
            speed={2500}
            className="marque-slider"
          >
            {new Array(7).fill(1)?.map((e, i) => (
              <SwiperSlide key={i}>
                <Image
                  src={`/images/left/${i < 9 ? "0" : ""}${i + 1}.webp`}
                  alt={`${i < 11 ? "0" : ""}${i + 1}.webp`}
                  width="70"
                  height="70"
                  className="group-hover:grayscale-0 grayscale dark:grayscale-0 opacity-50 dark:opacity-100"
                  layout="fixed"
                  sizes="8vw"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="col-span-6 relative group" dir="ltr">
          <div className="absolute top-0 left-0 h-full w-20 z-10 left-bg rotate-180 select-none pointer-events-none"></div>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            pagination={false}
            slidesPerView={"auto"}
            spaceBetween={0}
            navigation={false}
            loop={true}
            allowTouchMove={false}
            autoplay={{
              delay: 0,
              disableOnInteraction: true,
            }}
            centeredSlides={true}
            centerInsufficientSlides={false}
            centeredSlidesBounds={false}
            dir="rtl"
            speed={2500}
            className="marque-slider"
            breakpoints={{
              0: {
                spaceBetween: 2,
              },
              560: {
                spaceBetween: 25,
              },
            }}
          >
            {new Array(7).fill(1)?.map((e, i) => (
              <SwiperSlide key={i}>
                <Image
                  src={`/images/right/${i < 9 ? "0" : ""}${i + 1}.webp`}
                  alt={`${i < 11 ? "0" : ""}${i + 1}.webp`}
                  width="70"
                  height="70"
                  className="group-hover:grayscale-0 grayscale dark:grayscale-0 opacity-50 dark:opacity-100"
                  layout="fixed"
                  sizes="8vw"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default ListCompony;
