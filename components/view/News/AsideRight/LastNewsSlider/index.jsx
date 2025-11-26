import classes from "hooks/classes";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

function LastNewsSlider({ showBtnAll = true, data }) {
  return (
    <section
      className={classes(
        showBtnAll ? "mt-8" : "mt-0",
        "swiper-pagination-right swiper-pagination-blue-dark"
      )}
    >
      <div className="center-between mb-[15px]">
        <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[17px] font-pinar gap-[9px] center">
          <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
          اخبار
        </div>
        {showBtnAll && (
          <Link
            href="/news/list"
            title="مشاهده"
            aria-label="مشاهده"
            className="full-center text-[#1C1C1C] font-semibold text-sm w-[105px] h-[35px] rounded-[10px] bg-[#EBEBEB] hover:bg-[#d1d1d1] dark:bg-[#2860E6] dark:hover:bg-[#2151c0] glass dark:text-[#fff]"
          >
            مشاهده همه
          </Link>
        )}
      </div>
      <Swiper
        modules={[Autoplay, Pagination]}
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
            spaceBetween: 19,
          },
        }}
      >
        {data?.map((e) => (
          <SwiperSlide key={e?.id}>
            <Link href={`${e?.link}`} className="w-full block hover:opacity-80">
              <Image
                src={e?.image_full}
                alt={e?.title}
                width={50}
                height={50}
                layout="responsive"
                className="rounded-[10px]"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 25vw, 20vw"
              />
              <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-base mb-3 mt-[11px]">
                {e?.title}
              </div>
              <div className="text-[#3B3B3B] dark:text-[#D3D3D3] font-semibold text-sm">
                {new Date(e?.last_date)?.toLocaleDateString("fa-IR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default LastNewsSlider;
