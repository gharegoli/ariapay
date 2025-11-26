import MyModal from "components/common/MyModal";
import dynamic from "next/dynamic";
import Image from "next/image";
import { dataFormTypes, listQuantity } from "./data";
import { useState } from "react";
import useFetcherPanel from "hooks/useFetcher/useFetcherPanel";
import { BeatLoader } from "react-spinners";
import Inputs from "./inputs";
import Select from "../Select";
import MyDatePicker from "components/common/MyDatePicker";

const IconPhone = dynamic(
  () => import("components/view/SingleServices/icons/IconPhone.svg"),
  { ssr: false }
);

const IconUser = dynamic(() => import("icons/IconUser.svg"), { ssr: false });
const IconEmail = dynamic(() => import("icons/IconEmail.svg"), { ssr: false });

const IconThink = dynamic(
  () => import("components/view/SingleServices/icons/IconThink.svg"),
  { ssr: false }
);

function ModalSend({ open, setOpen, openModal, data }) {
  const [formData, setFormData] = useState({
    mobile: "",
    quantity: { label: "1 عدد", value: 1 },
  });
  const [loading, setLoading] = useState(false);
  const { post } = useFetcherPanel();
  const [steep, setSteep] = useState("form");

  const handelSubmit = async (event) => {
    event?.preventDefault();

    setLoading(true);

    let dataSend = {
      mobile: formData?.mobile,
      quantity: formData?.quantity?.value,
    };

    if (openModal?.selected?.id === 2) dataSend = formData;

    await post(
      openModal?.selected?.id === 1
        ? "apple-id/buy-usa-apple-id"
        : "apple-id/buy-custom-apple-id",
      dataSend,
      (res) => {
        if (res?.data?.url) return (window.location.href = res?.data?.url);

        setFormData((c) => ({ ...c, submitFormData: res?.data }));
        setSteep("otp");
      }
    );

    setLoading(false);
  };

  console.log(formData);

  return (
    <MyModal
      maxWidth="549px"
      open={open}
      handelClose={() => setOpen({ open: false, type: "telegram" })}
      title={
        <span className="center gap-[7px]">
          <Image
            src={data?.featured_image?.thumbnail}
            alt={dataFormTypes[openModal?.type]?.title}
            layout="fixed"
            width={31}
            height={32}
            className="hidden sm:block"
          />
          {dataFormTypes[openModal?.type]?.title}
        </span>
      }
    >
      <div className="center shadow-[0px_7px_44px_0px_#00000012] bg-[#fff] w-full h-[108px] sm:h-[128px] rounded-lg sm:rounded-[9px] mt-4 sm:mt-[28px] px-2.5 sm:px-3 py-2 gap-5 sm:gap-[37px]">
        <div
          className="rounded-lg sm:rounded-[5px] w-[120px] sm:w-[172px] h-[90px] sm:h-[108px] relative full-center flex-col gap-1.5 sm:gap-2 pt-5"
          style={{
            backgroundColor: dataFormTypes[openModal?.type]?.color,
          }}
        >
          <Image
            src="/images/shape-lines.webp"
            alt="shape"
            width={10}
            height={10}
            layout="responsive"
            className="absolute top-0 left-0 min-w-full max-h-full object-cover opacity-20 scale-[2] select-none pointer-events-none"
            objectFit="cover"
          />
          <div className="absolute top-2 left-2/4 -translate-x-2/4 text-[#fff] text-[23px] sm:text-[27px] opacity-[0.69] font-clash center min-w-fit">
            AppleId
          </div>
          <div className="bg-[#FFFFFF03] backdrop-blur-[28px] border border-solid border-[#f1f1f18f] w-[34px] sm:w-[41px] h-[34px] sm:h-10 full-center rounded-lg sm:rounded-[10px] z-10">
            <Image
              src={data?.featured_image?.thumbnail}
              alt={dataFormTypes[openModal?.type]?.title}
              layout="fixed"
              width={25}
              height={24}
              className="object-cover"
            />
          </div>
          <div className=" text-[#FFFFFF] font-bold text-center text-[10px] sm:text-xs">
            خرید اشتراک
          </div>
        </div>
        <div>
          <div className="text-[#2B2020] text-[13px] sm:text-[15px] font-semibold mb-4">
            {openModal?.selected?.name}
          </div>
          <div className="center gap-[11px]">
            <span className="text-[#2B2020] font-semibold text-xs sm:text-[15px]">
              قیمت :
            </span>
            <span className="text-[#2B2020] text-sm">
              <b className="text-xl font-bold ml-[7px]">
                {openModal?.selected?.price}
              </b>
              تومان
            </span>
          </div>
        </div>
      </div>
      {steep === "form" && (
        <>
          {openModal?.selected?.id === 1 && (
            <form onSubmit={handelSubmit} className="mt-6 sm:mt-7">
              <div>
                <label
                  htmlFor="mobile"
                  className="text-sm text-[#242424] mb-[7px] block"
                >
                  شماره تماس
                </label>
                <div className="center border border-solid border-[#D6D6D6] h-[50px] sm:h-[60px] rounded-lg px-3.5 gap-2">
                  <IconPhone />
                  <input
                    type="number"
                    name="mobile"
                    id="mobile"
                    className="w-full h-full bg-[#fff] bg-opacity-0 border-none outline-none placeholder:text-[#757575] text-sm sm:text-base"
                    placeholder="شماره تماس خود را وارد نمایید..."
                    onChange={(event) =>
                      setFormData((c) => ({
                        ...c,
                        mobile: event?.target?.value,
                      }))
                    }
                    value={formData?.mobile}
                  />
                </div>
              </div>
              <div className="mt-6 sm:mt-4">
                <Select
                  label="تعداد"
                  value={formData?.quantity}
                  onChange={(newValue) =>
                    setFormData((c) => ({ ...c, quantity: newValue }))
                  }
                  list={listQuantity}
                />
              </div>
              <div className="mt-6">
                <div className="center text-[#434343] font-bold gap-1 sm:ap-[9px] mb-1.5 sm:mb-2 text-[13px] sm:text-base">
                  <IconThink className="scale-75 sm:scale-100" />
                  توجه
                </div>
                <div className="text-[#4B4B57] font-bold text-[13px] sm:text-[15px] text-justify sm:text-start">
                  برای پرداخت در صورت روشن بودن VPN یا برنامه تغییر ای پی آن را
                  خاموش کنید
                </div>
              </div>
              <button
                type="submit"
                className="full-center text-[17px] font-bold bg-[#1B9D3F] w-full h-[51px] sm:h-[59px] rounded-lg text-[#fff] mt-6 sm:mt-[21px] glass hover:opacity-80"
              >
                {loading && <BeatLoader color="#fff" />}
                {!loading && "پرداخت"}
              </button>
            </form>
          )}

          {openModal?.selected?.id === 2 && (
            <form onSubmit={handelSubmit} className="mt-6 sm:mt-7">
              <div>
                <label
                  htmlFor="mobile"
                  className="text-sm text-[#242424] mb-[7px] block"
                >
                  شماره تماس
                </label>
                <div className="center border border-solid border-[#D6D6D6] h-[50px] sm:h-[60px] rounded-lg px-3.5 gap-2">
                  <IconPhone />
                  <input
                    type="number"
                    name="mobile"
                    id="mobile"
                    className="w-full h-full bg-[#fff] bg-opacity-0 border-none outline-none placeholder:text-[#757575] text-sm sm:text-base"
                    placeholder="شماره تماس خود را وارد نمایید..."
                    onChange={(event) =>
                      setFormData((c) => ({
                        ...c,
                        mobile: event?.target?.value,
                      }))
                    }
                    value={formData?.mobile}
                  />
                </div>
              </div>
              <div className="mt-6 sm:mt-4">
                <label
                  htmlFor="name"
                  className="text-sm text-[#242424] mb-[7px] block"
                >
                  نام (به لاتین)
                </label>
                <div className="center border border-solid border-[#D6D6D6] h-[50px] sm:h-[60px] rounded-lg px-3.5 gap-2">
                  <IconUser />
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="w-full h-full bg-[#fff] bg-opacity-0 border-none outline-none placeholder:text-[#757575] text-sm sm:text-base"
                    placeholder="نام را وارد نمایید..."
                    onChange={(event) =>
                      setFormData((c) => ({
                        ...c,
                        name: event?.target?.value,
                      }))
                    }
                    value={formData?.name}
                  />
                </div>
              </div>
              <div className="mt-6 sm:mt-4">
                <label
                  htmlFor="family"
                  className="text-sm text-[#242424] mb-[7px] block"
                >
                  نام خانوادگی (به لاتین)
                </label>
                <div className="center border border-solid border-[#D6D6D6] h-[50px] sm:h-[60px] rounded-lg px-3.5 gap-2">
                  <IconUser />
                  <input
                    type="text"
                    name="family"
                    id="family"
                    className="w-full h-full bg-[#fff] bg-opacity-0 border-none outline-none placeholder:text-[#757575] text-sm sm:text-base"
                    placeholder="نام خانوادگی را وارد نمایید..."
                    onChange={(event) =>
                      setFormData((c) => ({
                        ...c,
                        family: event?.target?.value,
                      }))
                    }
                    value={formData?.family}
                  />
                </div>
              </div>
              <div className="mt-6 sm:mt-4">
                <label
                  htmlFor="email"
                  className="text-sm text-[#242424] mb-[7px] block"
                >
                  ایمیل
                </label>
                <div className="center border border-solid border-[#D6D6D6] h-[50px] sm:h-[60px] rounded-lg px-3.5 gap-2">
                  <IconEmail className="[&>*]:stroke-[#000]" />
                  <input
                    type="text"
                    name="email"
                    id="email"
                    className="w-full h-full bg-[#fff] bg-opacity-0 border-none outline-none placeholder:text-[#757575] text-sm sm:text-base"
                    placeholder="ایمیل را وارد نمایید..."
                    onChange={(event) =>
                      setFormData((c) => ({
                        ...c,
                        email: event?.target?.value,
                      }))
                    }
                    value={formData?.email}
                  />
                </div>
              </div>
              <div className="mt-6 sm:mt-4">
                <MyDatePicker
                  id={"brith_day"}
                  label={"تاریخ تولد"}
                  onChange={(date) =>
                    setFormData((c) => ({
                      ...c,
                      brith_day: new Date(date)?.toLocaleDateString("en-US"),
                    }))
                  }
                  value={formData?.brith_day}
                />
              </div>
              <div className="mt-6">
                <div className="center text-[#434343] font-bold gap-1 sm:ap-[9px] mb-1.5 sm:mb-2 text-[13px] sm:text-base">
                  <IconThink className="scale-75 sm:scale-100" />
                  توجه
                </div>
                <div className="text-[#4B4B57] font-bold text-[13px] sm:text-[15px] text-justify sm:text-start">
                  برای پرداخت در صورت روشن بودن VPN یا برنامه تغییر ای پی آن را
                  خاموش کنید
                </div>
              </div>
              <button
                type="submit"
                className="full-center text-[17px] font-bold bg-[#1B9D3F] w-full h-[51px] sm:h-[59px] rounded-lg text-[#fff] mt-6 sm:mt-[21px] glass hover:opacity-80"
              >
                {loading && <BeatLoader color="#fff" />}
                {!loading && "پرداخت"}
              </button>
            </form>
          )}
        </>
      )}
      {steep === "otp" && (
        <div className="w-full">
          <div className="my-7">
            <div
              className="text-xl font-bold"
              style={{ color: dataFormTypes[openModal?.type]?.color }}
            >
              کد تایید را وارد نمایید
            </div>
            <div className="text-[#242424] text-sm mt-4">
              کد تایید برای شماره موبایل {formData?.mobile} ارسال گردید
            </div>
          </div>
          <Inputs setLoading={setLoading} formData={formData} />
          <div className="mt-7">
            <button
              className="full-center text-[#313131] text-[17px] hover:opacity-80 w-full"
              onClick={() => setSteep("form")}
            >
              تغییر شماره موبایل
            </button>
            <button
              type="submit"
              className="full-center text-[17px] font-bold bg-[#1B9D3F] w-full h-[51px] sm:h-[59px] rounded-lg text-[#fff] sm:mt-[21px] glass hover:opacity-80 mt-[21px]"
            >
              {loading && <BeatLoader color="#fff" />}
              {!loading && "تایید . پرداخت"}
            </button>
          </div>
        </div>
      )}
    </MyModal>
  );
}

export default ModalSend;
