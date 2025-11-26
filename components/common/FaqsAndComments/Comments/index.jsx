import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import { Autoplay, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import dataList from "./data";
import ModalSendComment from "./ModalSendComment";
import classes from "hooks/classes";
import CommentItem from "./CommnetItem";

const IconButton = dynamic(
  () => import("components/common/FaqsAndComments/icons/IconButton.svg"),
  { ssr: false }
);
const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});

function Comments({ comments, sendComment = false, post_id }) {
  const [openSendComment, setOpenSendComment] = useState(false);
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

  function buildCommentsTree(comments) {
    const map = {};
    const roots = [];

    // اول همه کامنت‌ها رو در یک map ذخیره می‌کنیم
    comments.forEach((c) => {
      map[c.id] = { ...c, children: [] };
    });

    // حالا ساختار درختی رو می‌سازیم
    comments.forEach((c) => {
      if (c.parent !== "0" && map[c.parent]) {
        map[c.parent].children.push(map[c.id]);
      } else {
        roots.push(map[c.id]);
      }
    });

    return roots;
  }

  const commentsTree = buildCommentsTree(comments || dataList);


  return (
    <div className="slider-vertical">
      <div className=" flex items-center justify-center sm:justify-start gap-1 sm:gap-[9px] text-[#292929] dark:text-[#F8F8F8] text-xl sm:text-[23px] font-semibold">
        <Image
          src="/images/cama.webp"
          alt="Cama"
          width={79}
          height={51}
          layout="fixed"
          className="max-w-[60px] sm:max-w-[79px]"
        />
        <span className="hidden sm:inline">
          مشتریان درباره آریاپی چه میگویند ؟
        </span>
        <span className="sm:hidden">نظرات کاربران آریاپی</span>
      </div>
      <p className="text-[#292929] dark:text-[#F8F8F8] text-[15px] mt-2 sm:mt-3 text-center sm:text-start">
        <span className="sm:block hidden">
          نظر برخی کاربران راجب آریاپی را بخوانید.
        </span>
        <span className="sm:hidden">
          کاربران در این قسمت به محصولات آریاپی رای داده اند
        </span>
      </p>
      <div className="mt-4 sm:mt-[33px]">
        <div className="center-between mb-[23px]">
          <div className="flex items-center justify-center sm:justify-start gap-[15px]">
            <button
              title="قبلی"
              className="full-center shadow-[0px_7px_27px_0px_#0000001C] w-[36px] h-[36px] rounded-xl bg-[#FCFDFF] border-[3px] border-solid border-[#F9F9F9] hover:opacity-80 dark:bg-[#0D2868] dark:border-none"
              onClick={onPrev}
            >
              <IconButton className="rotate-180 scale-150 dark:[&>path]:stroke-[#fff]" />
            </button>
            <button
              title="بعدی"
              className="full-center shadow-[0px_7px_27px_0px_#0000001C] w-[36px] h-[36px] rounded-xl bg-[#004AFF] border-[3px] border-solid border-[#F9F9F9] hover:opacity-80 dark:bg-[#004AFF] dark:border-none"
              onClick={onNext}
            >
              <IconButton className="[&>path]:stroke-[#fff] scale-150" />
            </button>
          </div>

          {sendComment && (
            <button
              onClick={() => setOpenSendComment(true)}
              className="full-center bg-[#2860E6] rounded-lg w-[147px] h-12 gap-2.5 text-[#fff] glass hover:opacity-85"
            >
              ارسال نظر
              <IconArrowLeft className="[&>path]:stroke-[#fff]" />
            </button>
          )}
        </div>
        <div>
          <Swiper
            ref={swiperRef}
            modules={[Navigation, Autoplay]}
            pagination={false}
            slidesPerView={3}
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
            direction="vertical"
            breakpoints={{
              0: {
                slidesPerView: 2,
                spaceBetween: 14,
              },
              760: {
                slidesPerView: 2,
                spaceBetween: 19,
              },
              480: {
                slidesPerView: 3,
                spaceBetween: 19,
              },
            }}
            lazy={true}
          >
            {(commentsTree || dataList)?.map((e, i) => (
              <SwiperSlide key={i}>
                <CommentItem comment={e} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      {sendComment && (
        <ModalSendComment
          open={openSendComment}
          setOpen={setOpenSendComment}
          post_id={post_id}
        />
      )}
    </div>
  );
}

export default Comments;
