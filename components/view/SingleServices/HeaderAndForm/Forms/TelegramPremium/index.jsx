import Image from "next/image";
import Select from "./Select";
import Input from "./Input";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Error } from "hooks/Toast";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});

function FormTelegramPremium({ setOpenModal, data }) {
  const [selected, setSelected] = useState(null);

  return (
    <section className="z-10 sticky container translate-y-[-20%] sm:translate-y-[-30%]">
      <div className="fade-in w-full bg-[#fff] dark:bg-[#152C64] shadow-[0px_7px_44px_0px_#00000012] rounded-lg px-3.5 sm:px-7 py-3.5 sm:py-[22px] min-h-[130px] sm:min-h-[172px] full-center flex-col">
        <div className="center-between w-full">
          <div className="hidden sm:center text-[#323232] dark:text-[#FFFFFF] font-semibold text-sm sm:text-[19px] gap-[7px] sm:gap-[14px]">
            <Image
              src={data?.featured_image?.thumbnail}
              alt={data?.title}
              layout="fixed"
              width={42}
              height={42}
              className="rounded-full max-w-[25px] sm:max-w-[42px]"
            />
            {data?.title}
          </div>
          {/* <div className="ml-5 gap-[14px] text-[#181818] dark:text-[#fff] font-bold text-[25px] hidden sm:center">
            4,500,000
            <span className="font-medium text-[17px]">تومان</span>
          </div> */}
          <div className="ml-5 gap-[14px] text-[#181818] dark:text-[#fff] font-bold text-[25px] hidden sm:center">
            {selected?.price} تومان
          </div>
        </div>
        <div className="center-between mt-[18px] w-full gap-x-2.5 flex-col sm:flex-row">
          <div className="center gap-y-[14px] gap-x-2.5 z-10 sticky w-full flex-col sm:flex-row">
            <Select selected={selected} setSelected={setSelected} />
          </div>
          <div className="center-between w-full sm:w-fit mt-[14px] sm:mt-0">
            <div className=" gap-[9px] text-[#181818] dark:text-[#fff] font-bold text-base center sm:hidden">
              {selected?.price}
              <span className="font-medium text-xs">تومان</span>
            </div>
            <button
              onClick={() => {
                if (selected?.status === 0)
                  return Error("پلن انتخابی غیر فعال میباشد");
                setOpenModal({ open: true, type: "telegram", selected });
              }}
              className="full-center text-[#fff] bg-[#2860E6] w-[110px] sm:w-[198px] h-[43px] sm:h-12 rounded-lg gap-1 sm:gap-2.5 glass hover:opacity-80 text-[13px] sm:text-base"
            >
              ثبت سفارش
              <IconArrowLeft className="[&>path]:stroke-[#fff] scale-[0.8] sm:scale-100" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FormTelegramPremium;
