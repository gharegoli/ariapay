import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";

const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });
const IconDislike = dynamic(() => import("icons/IconDislike.svg"), { ssr: false });
const IconLike = dynamic(() => import("icons/IconLike.svg"), { ssr: false });

/* -------------------- 🔹 تابع ساخت درخت کامنت‌ها -------------------- */
function buildCommentsTree(comments) {
  const map = {};
  const roots = [];

  comments?.forEach((c) => {
    map[c.id] = { ...c, children: [] };
  });

  comments?.forEach((c) => {
    if (c.parent !== "0" && map[c.parent]) {
      map[c.parent].children.push(map[c.id]);
    } else {
      roots.push(map[c.id]);
    }
  });

  return roots;
}

/* -------------------- 🔹 کامپوننت بازگشتی برای نمایش هر کامنت -------------------- */
function CommentItem({ comment }) {
  return (
    <div className="border border-solid border-[#DDDDDD] dark:border-[#1F3262] rounded-lg px-3.5 sm:px-7 py-3 sm:py-4 mb-[9px] sm:mb-[21px]">
      <div className="center-between">
        <div className="center">
          <div className="center text-[#212121] dark:text-[#DFDFDF] text-[11px] sm:text-xs gap-1.5 sm:gap-[9px]">
            {comment?.author}
          </div>
          <i className="w-[0.5px] h-5 bg-[#464646] rounded-sm mx-[21px] hidden sm:block"></i>
          <div className="hidden sm:center text-[#3B3C49] dark:text-[#DFDFDF] text-[11px] gap-[9px]">
            <IconDate className="[&>path]:stroke-[#3B3C49] dark:[&>path]:stroke-[#DFDFDF]" />
            {new Date(comment?.date)?.toLocaleTimeString("fa-IR", {
              year: "numeric",
              month: "long",
              day: "numeric",
              minute: "numeric",
              hour: "numeric",
            })}
          </div>
        </div>
      </div>

      <div className="text-[#282828] dark:text-[#E4E4E4] text-[10px] sm:text-sm font-normal text-justify leading-[20px] max-w-[783px] my-4">
        {comment?.content}
      </div>

      {/* 🔸 پاسخ‌ها */}
      {comment.children?.length > 0 && (
        <div className="border-r-2 border-[#E0E0E0] dark:border-[#22376D] pr-4 sm:pr-6 mt-4 space-y-4">
          {comment.children.map((child) => (
            <CommentItem key={child.id} comment={child} />
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------- 🔹 کامپوننت اصلی -------------------- */
function Comments({ post_id }) {
  const [formData, setFormData] = useState({});
  const { post, get } = useFetcher();
  const { data } = useSWR(`comments/${post_id}`, get);

  const onChange = (event) => {
    const { value, name } = event?.target;
    setFormData((c) => ({ ...c, [name]: value }));
  };

  const handelCreateComment = (event) => {
    event?.preventDefault();
    post("add-comment", { ...formData, post_id }, () => {
      setFormData({ author: "", content: "" });
    });
  };

  // 🔸 ساخت ساختار درختی از داده‌ها
  const commentsTree = buildCommentsTree(data || []);

  return (
    <section className="mt-10 sm:mt-14 fade-in">
      {/* 🔹 عنوان */}
      <div className="center-between">
        <div className="text-[#232121] dark:text-[#EDEDED] font-bold text-base sm:text-[25px] center gap-[9px] sm:gap-[19px] lg:mb-[27px]">
          <i className="w-[14px] h-[14px] rounded-[3px] bg-[#2860E6] block"></i>
          نظرات کاربران
        </div>
        <Link
          href="#submit-comment"
          className="full-center text-[#fff] bg-[#2860E6] dark:bg-[#1A45AC] w-[101px] sm:w-[148px] h-[36px] sm:h-[51px] rounded-lg text-sm sm:text-[17px] hover:opacity-80 glass sm:ml-5"
        >
          ثبت نظر
        </Link>
      </div>

      {/* 🔹 باکس اصلی */}
      <div className="bg-[#fff] dark:bg-[#0D2050] rounded-2xl sm:rounded-[19px] shadow-[0px_7px_44px_0px_#00000012] px-[17px] sm:px-7 py-[17px] sm:py-10 mt-7 sm:mt-[38px]">
        {/* 🔸 لیست نظرات */}
        {commentsTree?.length ? (
          commentsTree.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))
        ) : (
          <div className="text-center text-[#444] dark:text-[#ccc] text-sm py-5">
            هنوز نظری ثبت نشده است.
          </div>
        )}

        {/* 🔸 فرم ارسال نظر */}
        <div
          id="submit-comment"
          className="rounded-lg border sm:border-solid border-[#B8BDF3] dark:border-[#142D6B] sm:bg-[#fff] dark:sm:bg-[#142D6B] border-none px-0 sm:px-6 py-5 mt-8"
        >
          <div className="text-[#212121] dark:text-[#E6E6E6] mb-2.5 sm:mb-5 text-sm font-medium">
            نظر خود را ثبت کنید
          </div>
          <form onSubmit={handelCreateComment}>
            <div className="mb-3">
              <label
                htmlFor="author"
                className="text-[#212121] dark:text-[#E6E6E6] text-xs mb-[9px] sm:mb-4 block"
              >
                نام و نام خانوادگی
              </label>
              <input
                className="text-[#1b1b1b] text-[11px] sm:text-sm w-full border border-solid border-[#B0B1B6] rounded-lg resize-none h-[45px] outline-none focus:border-[#888] px-3 sm:px-5 py-2.5 sm:py-4 placeholder:font-light placeholder:text-[#676771] dark:placeholder:text-[#C8C8C8] dark:text-[#C8C8C8]  dark:border-[#89898975] bg-[#fff0]"
                name="author"
                id="author"
                placeholder="نام خود را وارد نمایید"
                onChange={onChange}
                value={formData?.author}
              />
            </div>

            <div>
              <label
                htmlFor="content"
                className="text-[#212121] dark:text-[#E6E6E6] text-xs mb-[9px] sm:mb-4 block"
              >
                متن نظر
              </label>
              <textarea
                className="text-black font-light text-[11px] sm:text-xs w-full border border-solid border-[#B0B1B6] rounded-lg resize-none h-[148px] outline-none focus:border-[#888] px-3 sm:px-5 py-2.5 sm:py-4 placeholder:font-light placeholder:text-[#676771] dark:placeholder:text-[#C8C8C8]  dark:text-[#C8C8C8]  dark:border-[#89898975] bg-[#fff0]"
                name="content"
                id="content"
                placeholder="متن نظر خود را وارد نمایید"
                onChange={onChange}
                value={formData?.content}
              ></textarea>
            </div>

            <button
              type="submit"
              className="full-center text-[#fff] bg-[#2860E6] dark:bg-[#1A45AC] w-full sm:w-[120px] h-[37px] sm:h-[43px] rounded-lg hover:opacity-80 glass mt-2 sm:mt-3.5 text-[10px] sm:text-base"
            >
              ثبت نظر
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Comments;
