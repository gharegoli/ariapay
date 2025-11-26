import dynamic from "next/dynamic";
import Link from "next/link";
import { dataSocial } from "../../data";

const IconBottom = dynamic(
  () => import("components/layout/MainLayout/icons/IconBottom.svg"),
  { ssr: false }
);

function SocialSection() {
  return (
    <section className="fade-in mt-7">
      <div className="center-between mb-5">
        <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[17px] font-pinar gap-[9px] center">
          <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
          شبکه های اجتماعی ما
        </div>
      </div>
      <ul>
        {dataSocial?.map((e, i) => (
          <li key={i}>
            <Link
              className="center-between hover:opacity-80 group"
              href={e?.href}
              title="مشاهده"
              rel="nofollow"
              target="_blank"
            >
              <div className="center gap-[9px]">
                <div className="bg-[#fff] dark:bg-[#152C64] shadow-[0px_8px_66px_0px_#0000000A] rounded-[7px] full-center w-[41px] h-[41px] group-hover:scale-105">
                  {e?.icon}
                </div>
                <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-sm">
                  {e?.title}
                  <span className="text-[#2860E6] mr-[13px]">{e?.value}</span>
                </div>
              </div>
              <IconBottom className="rotate-90 dark:[&>path]:stroke-[#fff]" />
            </Link>
            {i !== dataSocial?.length - 1 && (
              <i className="bg-[#BFBFBF] dark:bg-[#2A2A2A] h-[1px] w-full rounded-sm block my-[13px]"></i>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default SocialSection;
