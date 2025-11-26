import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

const handelGetTitleEn = (link) => {
  let arrayLinks = link?.split("/");
  if (!arrayLinks?.length) return null;
  arrayLinks = arrayLinks.filter((x) => x);

  let title = arrayLinks[arrayLinks?.length - 1];
  if (title?.includes("/")) title = title?.replaceAll("/", "");

  return title;
};

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});

function RelatedServices({ similar_services }) {
  if (!similar_services?.length) return null;

  return (
    <section className="fade-in container mt-14 sm:mt-20">
      <div className="mb-[15px] sm:mb-[25px] text-[#323232] dark:text-[#FFFFFF] font-bold text-[15px] sm:text-[26px]">
        {" "}
        خدمات مشابه
      </div>

      <div className="">
        <Swiper
          modules={[Autoplay]}
          pagination={false}
          slidesPerView={"auto"}
          spaceBetween={16}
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
              slidesPerView: 1.4,
              spaceBetween: 14,
            },
            547: {
              slidesPerView: 2,
              spaceBetween: 14,
            },
            789: {
              slidesPerView: 2.5,
              spaceBetween: 16,
            },
            967: {
              slidesPerView: 3.5,
              spaceBetween: 16,
            },
            1111: {
              slidesPerView: 4,
              spaceBetween: 16,
            },
          }}
        >
          {similar_services?.length &&
            similar_services?.map((e, i) => (
              <SwiperSlide key={e?.similar_service_id}>
                <Link
                  href={`/${e?.link}`}
                  className="block hover:opacity-80 group"
                >
                  <div className="rounded-[5px] sm:rounded-[7px] border border-solid border-[#E1E1E1] dark:border-[#0D245B] bg-[#fff] dark:bg-[#0D2050] px-2 py-[7px] pb-6 min-h-[260px] sm:min-h-[426px]">
                    <div className="relative bg-primary dark:bg-[#0D245B] rounded-[7px] sm:rounded-[9px] overflow-hidden h-[165px] sm:h-[320px] full-center">
                      <Image
                        src={e?.featured_image?.thumbnail}
                        alt={e?.title}
                        width={40}
                        height={40}
                        layout="responsive"
                      />
                    </div>
                    <div className="text-[#1F1F1F] dark:text-[#F6F6F6] font-bold text-[15px] sm:text-[17px] text-center mt-3 sm:mt-[15px]">
                      {e?.title}
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </section>
  );
}

export default RelatedServices;
