import Link from "next/link";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import CardLearn from "./Card";
import useFetcher from "hooks/useFetcher";
import useSWR from "swr";

function SliderLearns({ cat, url = null, title = null }) {
  const { get } = useFetcher();
  const { data } = useSWR(
    url || `list/trainings${cat?.id ? `?term_id=${cat?.id}` : ""}`,
    get
  );

  return (
    <section className="fade-in container mt-6 sm:mt-16 shadow-swiper">
      <div className="center-between ">
        <div className="center text-[#232121] dark:text-[#fff] font-semibold text-[15px] sm:text-[25px] gap-[9px] sm:gap-[19px]">
          <i className="bg-[#2860E6] w-1 sm:w-[14px] h-[27px] sm:h-[14px] rounded-[3px] block"></i>
          {cat?.name || title}
        </div>
        <Link
          href={`/trainings/list?category=${cat?.id}`}
          className="full-center text-[#1C1C1C] dark:text-[#fff] font-semibold text-sm sm:text-[18px] bg-[#EBEBEB] dark:bg-[#2860E6] w-[99px] sm:w-[134px] h-[39px] sm:h-[45px] rounded-[10px] hover:opacity-80 glass"
        >
          مشاهده همه
        </Link>
      </div>
      <div className="-mt-5 sm:-mt-4">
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
              slidesPerView: 1.2,
              spaceBetween: 11,
            },
            455: {
              slidesPerView: 2,
              spaceBetween: 11,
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
          {data?.posts?.map((e) => (
            <SwiperSlide key={e?.id}>
              <CardLearn data={e} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SliderLearns;
