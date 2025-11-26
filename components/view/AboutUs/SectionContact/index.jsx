import Link from "next/link";
import { dataCards } from "./data";

function SectionContact() {
  return (
    <section className="container mt-20">
      <div className="grid grid-cols-12 gap-[17px] sm:gap-3 md:gap-[21px]">
        {dataCards?.map((e, i) => (
          <div
            key={i}
            className="fade-in col-span-12 sm:col-span-6 lg:col-span-4 shadow-[0px_7px_44px_0px_#0000000A] bg-[#fff] dark:bg-[#0D2050] rounded-md sm:rounded-lg full-center flex-col h-[275px] md:h-[338px] last:col-span-12 last:lg:col-span-4"
          >
            <div className="full-center w-[132px] md:w-[162px] h-[132px] md:h-[162px] rounded-full border border-dashed border-[#B4CAFF] dark:border-[#7B7B7B]">
              <div className="full-center w-[107px] md:w-[131px] h-[107px] md:h-[131px] rounded-full border border-dashed border-[#B4CAFF] dark:border-[#7B7B7B]">
                <span className="scale-90 md:scale-100">{e?.icon}</span>
              </div>
            </div>
            <div className="center-between my-[22px] md:my-[27px] w-full px-7 sm:px-4 xl:px-9">
              <div className="text-[#2860E6] dark:text-[#fff] font-bold text-[17px] md:text-[21px]">
                {e?.key}
              </div>
              <Link
                href="#"
                className="bg-[#2860E6] px-[17px] md:px-[22px] py-1.5 md:py-2 rounded-md md:rounded-lg text-center text-[#fff] hover:opacity-80 glass text-[13px] md:text-base"
              >
                {e?.value}
              </Link>
            </div>
            <div className="text-[#323232] dark:text-[#CBCBCB] font-bold text-sm md:text-[18px] text-center">
              {e?.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SectionContact;
