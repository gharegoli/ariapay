import dynamic from "next/dynamic";
import Link from "next/link";

const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

const data = [
  {
    username: "سعید",
    text: " من حساب بایننس رو وریفای نکردم و حسابم بلوکه شده بود که با تیم وریفای حساب آریاپی صحبت کردم و با کمک اونها تونستم حسابم رو برگردونم و به موجودیم دسترسی پیدا کنم. ",
    created_at: "Sun Dec 01 2024 15:50:38 GMT+0330 (Iran Standard Time)",
  },
  {
    username: "مبینا",
    text: " من یک تریدر هستم و نیاز به یک آی پی ثابت و اختصاصی برای کارم داشتم. از سایتهای زیادی گرفتم اما همشون بعد مدتی سرعتشون افت میکرد. اما از آی پی ثابتی که از شما گرفتم واقعا راضی هستم. ",
    created_at: "Sun Dec 01 2024 15:50:38 GMT+0330 (Iran Standard Time)",
  },
];

function LastComments() {
  return (
    <section className="mt-6">
      <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[17px] font-pinar gap-[9px] center mb-5">
        <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
        جدیدترین نظرات
      </div>
      <ul>
        {data?.map((e, i) => (
          <li key={i}>
            <div className="hover:opacity-80 block">
              <div className="center text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[17px] gap-[13px]">
                {e?.username}
                <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-sm">
                  {new Date(e?.created_at)?.toLocaleDateString("fa-IR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="center text-[#3B3B3B] dark:text-[#ECECEC] text-sm leading-[27px] gap-4 mt-3 text-justify">
                {e?.text}
                {/* <IconBottom className="min-w-fit rotate-90 scale-125 dark:[&>path]:stroke-[#fff]" /> */}
              </div>
            </div>
            {i !== 1 && (
              <i className="bg-[#BFBFBF] dark:bg-[#2A2A2A] h-[1px] w-full rounded-sm block my-[15px]"></i>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default LastComments;
