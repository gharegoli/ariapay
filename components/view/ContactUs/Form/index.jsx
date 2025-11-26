import Image from "next/image";
import Select from "./Select";
import Input from "./Input";
import { dataForm } from "../data";
import dynamic from "next/dynamic";

const IconArrowLeft = dynamic(() => import("icons/IconArrowLeft.svg"), {
  ssr: false,
});

function Form() {
  return (
    <section className="fade-in container my-10">
      <h2 className="text-[17px] sm:text-[26px] font-bold text-[#2860E6]">
        <span className="text-[#323232] dark:text-[#F0F0F0]">
          برای پیگیری سفارش خود و یا طرح سوال،
        </span>{" "}
        فرم زیر را تکمیل کنید.
      </h2>
      <div className="center-between rounded-xl w-full border 2md:border-solid border-none border-[#E1E1E1] dark:border-opacity-0 sm:px-[18px] py-2 md:py-7 mt-[23px] gap-y-5 sm:gap-y-10 2md:gap-y-[21px] gap-x-[25px] flex-col-reverse 2md:flex-row">
        <form className="w-full grid grid-cols-12 gap-x-[13px] gap-y-[17px] sm:gap-y-[21px]">
          <div className="col-span-12 sm:col-span-6">
            <Select />
          </div>
          {dataForm?.map((e, i) => (
            <div key={i} className="col-span-12 sm:col-span-6">
              <Input {...e} />
            </div>
          ))}
          <div className="col-span-12">
            <div>
              <label
                htmlFor={"textarea"}
                className="text-[#242424] dark:text-[#E9E9E9] text-[13px] sm:text-[15px]"
              >
                متن پیام
              </label>
              <div className="center border border-solid border-[#D6D6D6] dark:border-[#787878] rounded-[7px] w-full gap-2 mt-1.5 h-[96px]">
                <textarea
                  type="text"
                  className="w-full bg-[#fff] bg-opacity-0 border-none outline-none placeholder:text-[#757575] text-[#272727] dark:text-[#f5f5f5] h-full py-1.5 sm:py-2 px-2.5 sm:px-3.5 text-[13px] sm:text-[15px] resize-none"
                  placeholder={"متن پیام خود را وارد نمایید..."}
                  id={"message"}
                  name={"message"}
                />
              </div>
            </div>
          </div>
          <div className="col-span-12">
            <button className="full-center text-[#fff] font-semibold w-[118px] sm:w-[146px] h-11 sm:h-12 rounded-lg bg-[#2860E6] gap-1.5 sm:gap-2.5 hover:opacity-80 text-[13px] sm:text-base glass">
              ارسال فرم
              <IconArrowLeft className="[&>path]:stroke-[#fff] scale-80 sm:scale-100" />
            </button>
          </div>
        </form>
        <div className="">
          <Image
            src="/images/contact-us.png"
            alt="برای پیگیری سفارش خود و یا طرح سوال، فرم زیر را تکمیل کنید."
            width={485}
            height={343}
            layout="fixed"
            className="max-w-[300px] min-w-[300px] lg:max-w-[400px] lg:min-w-[400px] xl:max-w-[485px] xl:min-w-[485px] dark:hidden"
          />
          <Image
            src="/images/contact-us-dark.png"
            alt="برای پیگیری سفارش خود و یا طرح سوال، فرم زیر را تکمیل کنید."
            width={485}
            height={343}
            layout="fixed"
            className="max-w-[300px] min-w-[300px] lg:max-w-[400px] lg:min-w-[400px] hidden dark:block"
          />
        </div>
      </div>
    </section>
  );
}

export default Form;
