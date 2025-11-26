import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});
const IconLearn = dynamic(() => import("icons/IconLearn.svg"), {
  ssr: false,
});

function CategoryLearns({ categoryList }) {
  const swiperRef = useRef();

  return (
    <section className="fade-in max-w-[1340px] mx-auto sm:px-5 w-full mt-32 -z-0 sticky">
      <h2 className="full-center text-[#3B3B3B] dark:text-[#fff] font-semibold text-xl sm:text-[28px] mb-0 sm:mb-[32px]">
        <span className="text-[#2860E6] mx-1">دسته بندی</span>
        آموزش های آریاپی
      </h2>
      <div className="sm:bg-[#fff] dark:bg-[#152C64] sm:shadow-[9px_15px_55px_0px_#00000005] w-full h-[167px] rounded-[9px] sm:px-8 full-center gap-6">
        <button
          title="قبلی"
          className="hidden 2md:full-center w-[41px] min-w-[41px] h-[41px] rounded-full bg-[#EAF2FF] hover:bg-[#bad1f7] dark:bg-[#0D2050] dark:hover:bg-[#102866]"
        >
          <IconArrowLeft className="dark:[&>path]:stroke-[#fff] [&>path]:stroke-[#525FE1] rotate-180" />
        </button>
        <div className="w-full 2md:w-[90%] -mt-6 sm:mt-0">
          {Array.isArray(categoryList) && (
            <Swiper
              ref={swiperRef}
              modules={[Autoplay]}
              pagination={false}
              slidesPerView={"auto"}
              spaceBetween={13}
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
                  slidesPerView: 2.3,
                  spaceBetween: 9,
                  centeredSlides: true,
                },
                560: {
                  slidesPerView: 3,
                  spaceBetween: 9,
                },
                906: {
                  slidesPerView: 4,
                  spaceBetween: 13,
                },
                967: {
                  slidesPerView: 4.5,
                  spaceBetween: 13,
                },
                1111: {
                  slidesPerView: 5,
                  spaceBetween: 13,
                },
              }}
            >
              {categoryList?.map((e, i) => (
                <SwiperSlide key={e?.id}>
                  <Link
                    href={`/trainings/list?category=${e?.id}`}
                    className="border border-solid border-[#B0B0B0] rounded-[5px] sm:rounded-[8px] full-center flex-col gap-[11px] sm:gap-[18px] h-[85px] sm:h-[118px] text-[#3B3B3B] dark:text-[#EBEBEB] font-semibold text-xs sm:text-[16px] hover:bg-[#f5f5f5] hover:border-[#cacaca] dark:border-[#405FAC] dark:hover:border-[#2b4380] dark:hover:bg-[#2449a7]"
                  >
                    <IconLearn className="dark:[&>path]:stroke-[#fff]" />
                    {e?.name}
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
        <button
          title="بعدی"
          className="hidden 2md:full-center w-[41px] min-w-[41px] h-[41px] rounded-full bg-[#EAF2FF] hover:bg-[#bad1f7] dark:bg-[#0D2050] dark:hover:bg-[#102866]"
        >
          <IconArrowLeft className="dark:[&>path]:stroke-[#fff] [&>path]:stroke-[#525FE1]" />
        </button>
      </div>
    </section>
  );
}

export default CategoryLearns;
