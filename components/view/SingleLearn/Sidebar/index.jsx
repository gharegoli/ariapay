import useFetcher from "hooks/useFetcher";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { getSlug } from "pages/[slug]";
import useSWR from "swr";
import Banner from "./Banner";

const IconLearn = dynamic(() => import("icons/IconLearn.svg"), { ssr: false });
const IconThink = dynamic(() => import("icons/IconThink.svg"), { ssr: false });
const IconFaq = dynamic(() => import("icons/IconFaq.svg"), { ssr: false });
const IconArrowLeft2 = dynamic(() => import("icons/IconArrowLeft2.svg"), {
  ssr: false,
});
const IconArrowLeft2Dark = dynamic(
  () => import("icons/IconArrowLeft2Dark.svg"),
  {
    ssr: false,
  }
);

function Sidebar({ learn_id }) {
  const { get } = useFetcher();
  const { data } = useSWR(
    learn_id ? `related/trainings/${learn_id}` : null,
    get
  );
  const servicesSWR = useSWR("theme-options/service", get);

  return (
    <>
      {/* services  */}
      <section className="fade-in w-full shadow-[0px_8px_66px_0px_#0000000A] bg-white dark:bg-[#152C64] py-5 px-3 rounded-[10px] mb-[17px]">
        <div className="center text-[#1B1B1B] dark:text-[#EFEFEF] text-[15px] font-semibold gap-1 mb-2.5">
          {" "}
          <i className="bg-primary dark:bg-[#EDEDED] rounded-[3px] w-1 h-[21px] block"></i>
          خدمات محبو آریاپی
        </div>
        <ul>
          {servicesSWR?.data?.data?.map((e, i) => (
            <li key={i} className="mb-[14px] last:mb-0">
              <Link
                href={"/" + getSlug(e?.link_service)}
                className="center-between hover:opacity-80"
              >
                <div className="center text-[#353535] dark:text-[#F2F2F2] font-semibold text-[15px] gap-[8px]">
                  <Image
                    src={e?.icon_service}
                    alt={e?.title_fr}
                    layout="fixed"
                    width={25}
                    height={25}
                  />
                  {e?.title_fr}
                </div>

                <IconThink className="dark:[&>*]:stroke-[#EDEDED]" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {/* learns by category  */}
      {data?.posts?.length ? (
        <section className="fade-in w-full shadow-[0px_8px_66px_0px_#0000000A] bg-white dark:bg-[#152C64] py-5 px-3 rounded-[10px] mb-[17px]">
          <div className="center text-[#1B1B1B] dark:text-[#EFEFEF] text-[15px] font-semibold gap-1 mb-2.5">
            {" "}
            <i className="bg-primary dark:bg-[#EDEDED] rounded-[3px] w-1 h-[21px] block"></i>
            آموزش های مرتبط
          </div>
          <ul>
            {data?.posts?.map((e, i) => (
              <li key={i} className="mb-[14px] last:mb-0 group">
                <Link
                  href={`${e?.link}`}
                  className="center-between gap-[18px] text-sm font-semibold text-justify leading-[21px] text-[#3B3B3B] group-hover:text-[#2c2c2c] dark:text-[#E5E5E5] dark:group-hover:text-[#fff] dark:hover:opacity-80"
                >
                  {e?.title}
                  <IconArrowLeft2 className="scale-90 group-hover:opacity-80 dark:hidden origin-left" />
                  <IconArrowLeft2Dark className="hidden dark:inline-block scale-90 group-hover:opacity-80 origin-left" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* baibans  */}
      <Banner nameBanner="adds_trainings1" />
      {/* master card  */}
      <Banner nameBanner="adds_trainings2" />
    </>
  );
}

export default Sidebar;
