import Image from "next/image";
import Link from "next/link";
import { Autoplay, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

function NewsTop({ topNews }) {
  console.log("topNews=->", topNews);

  return (
    <header className="fade-in bg-[#EFF4FF] dark:bg-[#0F224F] h-[125px] sm:h-[158px] w-full flex items-end justify-center swiper-pagination-blue pb-0 sm:pb-2.5 -mt-3.5">
      <div className="max-w-[1386px] mx-auto px-5 w-full translate-y-2 sm:translate-y-0">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{
            clickable: true,
          }}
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
              spaceBetween: 14,
            },
            455: {
              slidesPerView: 1,
              spaceBetween: 14,
            },
            789: {
              slidesPerView: 2,
              spaceBetween: 19,
            },
            967: {
              slidesPerView: 2.5,
              spaceBetween: 67,
            },
            1187: {
              slidesPerView: 3,
              spaceBetween: 67,
            },
          }}
        >
          {topNews?.data?.posts.map((e, i) => (
            <SwiperSlide key={e?.id}>
              <Link
                href={`${e?.link}`}
                className="center gap-[25px] pb-0.5 sm:pb-0 hover:opacity-80"
                title={"مشاهده"}
                aria-label={"مشاهده"}
              >
                <Image
                  src={e?.image_thumb}
                  alt={e?.title}
                  width={82}
                  height={82}
                  layout="fixed"
                  className="rounded-full max-w-[65px] sm:max-w-[82px] min-w-[82px] min-h-[82px] object-cover"
                  objectFit="cover"
                />
                <div>
                  <div className="text-primary dark:text-[#ECECEC] font-semibold text-[13px] sm:text-sm mb-[7px] sm:mb-2.5">
                    {e?.categories?.length ? e?.categories[0]?.title : "اخبار"}
                  </div>
                  <div className="text-[#1C1C1C] dark:text-[#D7D7D7] text-xs sm:text-base">
                    {e?.title}
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </header>
  );
}

export default NewsTop;
