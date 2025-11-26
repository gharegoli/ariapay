import Image from "next/image"
import Timer from "./Timer"
import {useState} from "react"
import classes from "hooks/classes"
import Input from "./Input"
import axios from "axios"
import handelErrors from "hooks/useFetcher/handelErrors"
import {ClipLoader} from "react-spinners"
import {getCookie} from "hooks/useCookie"


function PrizeSection({pageData}) {
    const [start, setStart] = useState(false)
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({mobile: "", code: ""})
    const [loading, setLoading] = useState(false)


    const handelSubmit = async (event) => {
        event?.preventDefault();
        setLoading(true)

        try {
            const res = await axios.post("https://panel.ariapay.me/api/redeemRewardCode",
                {...formData, id: pageData?.id},
                formData, {
                    headers: {
                        Accept: "application/json",
                        "Content-type": "application/json",
                        authorization: "Bearer " + getCookie("token"),
                    }
                })


            if (res?.status === 200) {


                setFormData({mobile: "", code: ""})
            }

        } catch (err) {
            handelErrors(err?.response)
        }


        setLoading(false)


    }


    return (
        <section className="container mt-16 ">

            {/*<section className="bg-gradient-to-r from-blue-300/20 via-purple-300/20 to-pink-300/20 min-h-screen flex items-center justify-center">*/}

            {/*ghablish*/}
            {/*<div className={classes("w-full bg-[#514FEE] rounded-lg py-6 grid grid-cols-12 pr-5 sm:pr-10 items-center relative gap-6", showForm ? "pl-4 sm:pl-10 min-h-[381px]" : "pl-4 sm:pl-14 min-h-[351px]")}>*/}
            <div
                style={{
                    backgroundImage: "url('/images/BackSection.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                }}
                className={classes("w-full   rounded-lg py-6 grid grid-cols-12 pr-5 sm:pr-10 items-center relative gap-6", showForm ? "pl-4 sm:pl-10 min-h-[381px]" : "pl-4 sm:pl-14 min-h-[351px]")}>

                {/* <Image src="/images/gift.jpg" alt="گیفت" width={191} height={191} layout="fixed" className="rounded-[70px] absolute right-[90px] top-6 rotate-[16deg] opacity-20" /> */}
                <div
                    style={{
                        backgroundColor: "rgba(255,255,255,0.20)",
                        boxShadow: "inset rgb(255 255 255 / 40%) -1px 1px 10px 0px",
                        border: "1px solid #ffffff4f"
                    }}
                    className={classes("backdrop-blur-sm  p-6 rounded-2xl  text-white     col-span-12 lg:col-span-8 z-10 sticky")}>
                    <div className="text-[#F6F6F6] font-bold text-2xl mb-3 center gap-2">
                        کدهای جایزه روزانه در استوری اینستاگرام 🎁
                    </div>
                    <div
                        className="text-black font-semibold text-[12px] leading-[22px] max-w-[609px] mb-0 text-justify">
                        <p>
                            هر روز در استوری اینستاگرام آریاپی کدهای جایزه مخصوص دنبال‌کننده‌ها منتشر می‌شود. فقط کافی
                            است
                            استوری را ببینی، کد را برداری و همین‌جا در باکس جایزه وارد کنی. بعد از ثبت و تایید کد، مبلغ
                            جایزه
                            به ‌صورت خودکار و بدون هیچ کار
                            اضافه‌ای از سمت شما، مستقیم به کیف پول حساب کاربری‌تان در سایت
                            واریز می ‌شود.
                        </p>

                        <ul className="">
                            <li><span className="">*</span> کدهای جدید به صورت روزانه در استوری اینستاگرام آریاپی منتشر
                                می‌شود
                            </li>
                            <li><span className="">*</span> هر روز فقط با ۱۰ دقیقه وقت گذاشتن می‌تونی درآمد داشته باشی
                            </li>
                            <li><span className="">*</span> مناسب برای کسانی که می‌خواهند بدون سرمایه اولیه، کم‌کم
                                موجودی کیف پول خود را افزایش بدهند
                            </li>
                            <li><span className="">*</span> امکان استفاده از جایزه برای خرید انواع سرویس‌ها و یا برداشت
                                ریالی از طریق سایت
                            </li>
                        </ul>

                        <p className="mt-۲">
                            اگر هر روز استوری آریاپی را چک کنی، این باکس جایزه می‌تواند برایت به یک منبع درآمد کوچک اما
                            دائمی تبدیل شود.
                        </p>
                    </div>


                    <button
                        // style={{boxShadow: "#0000001f 4px 4px 20px"}}
                        style={{ boxShadow: "inset rgb(255 255 255 / 40%) -1px 1px 10px 0px"}}
                        className=" hover:opacity-85 glass full-center px-5 py-2 backdrop-blur-sm  shadow-lg text-white rounded-md gap-2 mt-8">
                        <svg style={{filter: "drop-shadow(0 0 8px white)"}} width="29" height="29" viewBox="0 0 29 29"
                             fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                  d="M14.2601 3.56543C11.3552 3.56543 10.9915 3.57755 9.85064 3.6296C8.71191 3.68166 7.93398 3.86277 7.25374 4.12731C6.5407 4.39541 5.89397 4.81611 5.35918 5.36087C4.81529 5.89504 4.39433 6.54131 4.12562 7.25472C3.86251 7.93496 3.68068 8.7136 3.62863 9.85233C3.57729 10.9925 3.56445 11.3554 3.56445 14.2611C3.56445 17.1667 3.57657 17.5297 3.62863 18.6705C3.68068 19.8093 3.86179 20.5872 4.12633 21.2674C4.39444 21.9805 4.81513 22.6272 5.3599 23.162C5.89408 23.7059 6.54035 24.1268 7.25374 24.3956C7.93398 24.6594 8.71191 24.8405 9.85064 24.8926C10.9915 24.9446 11.3552 24.9567 14.2601 24.9567C17.165 24.9567 17.5287 24.9446 18.6696 24.8926C19.8083 24.8405 20.5862 24.6594 21.2665 24.3949C21.9795 24.1268 22.6262 23.7061 23.161 23.1613C23.7049 22.6271 24.1259 21.9809 24.3946 21.2674C24.6584 20.5872 24.8395 19.8093 24.8916 18.6705C24.9436 17.5297 24.9558 17.166 24.9558 14.2611C24.9558 11.3561 24.9436 10.9925 24.8916 9.85162C24.8395 8.71289 24.6584 7.93496 24.3939 7.25472C24.1254 6.54101 23.7044 5.89446 23.1603 5.36016C22.6261 4.81627 21.9799 4.39531 21.2665 4.12659C20.5862 3.86348 19.8076 3.68166 18.6689 3.6296C17.5287 3.57826 17.1658 3.56543 14.2601 3.56543ZM14.2601 5.49279C17.1158 5.49279 17.4545 5.50348 18.5826 5.55482C19.625 5.60259 20.1912 5.77586 20.5684 5.92346C21.0675 6.1167 21.4241 6.34915 21.7984 6.72279C22.1727 7.09713 22.4045 7.45366 22.5977 7.95279C22.7446 8.32999 22.9186 8.89614 22.9664 9.93861C23.0177 11.0666 23.0284 11.4053 23.0284 14.2611C23.0284 17.1168 23.0177 17.4555 22.9664 18.5836C22.9186 19.626 22.7453 20.1922 22.5977 20.5694C22.4265 21.034 22.1534 21.4543 21.7984 21.7994C21.4533 22.1545 21.033 22.4276 20.5684 22.5987C20.1912 22.7456 19.625 22.9196 18.5826 22.9673C17.4545 23.0187 17.1166 23.0294 14.2601 23.0294C11.4037 23.0294 11.0657 23.0187 9.93764 22.9673C8.89517 22.9196 8.32901 22.7463 7.95181 22.5987C7.48723 22.4275 7.06693 22.1544 6.72181 21.7994C6.36684 21.4542 6.09371 21.0339 5.92249 20.5694C5.7756 20.1922 5.60162 19.626 5.55384 18.5836C5.50251 17.4555 5.49181 17.1168 5.49181 14.2611C5.49181 11.4053 5.50251 11.0666 5.55384 9.93861C5.60162 8.89614 5.77489 8.32999 5.92249 7.95279C6.11572 7.45366 6.34817 7.09713 6.72181 6.72279C7.06688 6.36772 7.4872 6.09458 7.95181 5.92346C8.32901 5.77658 8.89517 5.60259 9.93764 5.55482C11.0657 5.50348 11.4044 5.49279 14.2601 5.49279Z"
                                  fill="#fff"/>
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                  d="M14.2612 17.8295C13.7926 17.8295 13.3285 17.7372 12.8955 17.5578C12.4625 17.3785 12.0691 17.1156 11.7377 16.7842C11.4063 16.4528 11.1435 16.0594 10.9641 15.6264C10.7848 15.1934 10.6925 14.7293 10.6925 14.2607C10.6925 13.792 10.7848 13.328 10.9641 12.895C11.1435 12.462 11.4063 12.0686 11.7377 11.7372C12.0691 11.4058 12.4625 11.1429 12.8955 10.9636C13.3285 10.7842 13.7926 10.6919 14.2612 10.6919C15.2077 10.6919 16.1155 11.0679 16.7847 11.7372C17.454 12.4064 17.83 13.3142 17.83 14.2607C17.83 15.2072 17.454 16.1149 16.7847 16.7842C16.1155 17.4535 15.2077 17.8295 14.2612 17.8295ZM14.2612 8.76312C12.8032 8.76312 11.4049 9.34232 10.3739 10.3733C9.34288 11.4043 8.76367 12.8026 8.76367 14.2607C8.76367 15.7187 9.34288 17.1171 10.3739 18.148C11.4049 19.179 12.8032 19.7582 14.2612 19.7582C15.7193 19.7582 17.1176 19.179 18.1486 18.148C19.1796 17.1171 19.7588 15.7187 19.7588 14.2607C19.7588 12.8026 19.1796 11.4043 18.1486 10.3733C17.1176 9.34232 15.7193 8.76312 14.2612 8.76312ZM21.3582 8.66329C21.3582 9.00795 21.2212 9.33848 20.9775 9.58219C20.7338 9.8259 20.4033 9.96281 20.0586 9.96281C19.714 9.96281 19.3834 9.8259 19.1397 9.58219C18.896 9.33848 18.7591 9.00795 18.7591 8.66329C18.7591 8.31864 18.896 7.9881 19.1397 7.74439C19.3834 7.50068 19.714 7.36377 20.0586 7.36377C20.4033 7.36377 20.7338 7.50068 20.9775 7.74439C21.2212 7.9881 21.3582 8.31864 21.3582 8.66329Z"
                                  fill="#fff"/>
                        </svg>
                        عضویت در اینیستاگرام
                    </button>
                </div>

                {showForm && (
                    <>
                        <form style={{
                            backgroundColor: "rgba(255,255,255,0.20)",
                            boxShadow: "inset rgb(255 255 255 / 40%) -1px 1px 10px 0px",
                            border: "1px solid #ffffff4f"
                        }}
                              onSubmit={handelSubmit}
                              className="backdrop-blur-sm full-center flex-col gap-y-3 col-span-12 lg:col-span-4 relative bg-black/40  rounded-2xl px-4 sm:px-8 py-4 sm:py-14">
                            <Input type="number" size="small" id={"mobile"} label={"شماره موبایل"}
                                   placeholder={"شماره موبایل خود را وارد نمایید"} value={formData?.mobile}
                                   onChange={e => setFormData(c => ({...c, mobile: e?.target?.value}))}/>
                            <Input size="small" id={"code"} label={"کد"} placeholder={" کد خود را وارد نمایید"}
                                   value={formData?.code}
                                   onChange={e => setFormData(c => ({...c, code: e?.target?.value}))}/>

                            <div className="w-full mt-2">
                                <button
                                    style={{boxShadow: "inset rgb(255 255 255 / 40%) -1px 1px 10px 0px"}}
                                    disabled={loading}
                                        className="backdrop-blur-sm flex items-center justify-center w-[129px] h-11 rounded-lg border border-solid border-[#E2E2E2] gap-[15px] text-sm px-4 sm:px-0 mt-3 glass text-[#fafafa]">
                                    {loading ? <ClipLoader size={13} color="#fff"/> : ""}
                                    دریافت جایزه
                                </button>
                            </div>
                        </form>
                    </>
                )}
                {/*<Image src="/images/gift-2.jpg" alt="گیفت" width={35} height={35} layout="fixed"*/}
                {/*       className="rounded-xl absolute left-[40px] bottom-3 -rotate-12"/>*/}
                <Image src="/images/gift-2.jpg" alt="گیفت" width={35} height={35} layout="fixed"
                       className="rounded-xl absolute right-[55%] bottom-[130px] rotate-12 blur-[2px]"/>
                {/*<Image src="/images/gift-2.jpg" alt="گیفت" width={35} height={35} layout="fixed"*/}
                {/*       className="rounded-xl absolute left-[40px] top-2 rotate-12 blur-[3px]"/>*/}
                {!showForm && (
                    <>

                        <div className="col-span-12 lg:col-span-4 relative z-10 flex justify-center">
                            <div
                                style={{
                                    backgroundColor: "rgba(255,255,255,0.20)",
                                    boxShadow: "inset rgb(255 255 255 / 40%) -1px 1px 10px 0px",
                                    border: "1px solid #ffffff4f"
                                }}
                                className="relative  w-full max-w-[360px] rounded-2xl px-6 py-6
                 backdrop-blur-sm  text-white">

                                {/* برچسب بالا */}
                                <div className=" flex items-center justify-between mb-5">
                                    <span
                                        className="text-[12px] px-3 py-1 rounded-full bg-white/10 border border-white text-[#eee]">
                                        باکس جایزه امروز
                                    </span>

                                    {/* آیکون گیفت */}
                                    <svg
                                        style={{filter: "drop-shadow(0 0 8px white)"}}
                                        className="w-9 h-9 border-y-2 shadow-lg rounded-lg "
                                        viewBox="0 0 64 64" fill="none"
                                        xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <defs>
                                            <linearGradient id="giftBox" x1="0" y1="0" x2="1" y2="1">
                                                <stop offset="0%" stopColor="#f97316"/>
                                                <stop offset="100%" stopColor="#ec4899"/>
                                            </linearGradient>
                                            <linearGradient id="giftRibbon" x1="0" y1="0" x2="1" y2="1">
                                                <stop offset="0%" stopColor="#facc15"/>
                                                <stop offset="100%" stopColor="#eab308"/>
                                            </linearGradient>
                                        </defs>
                                        <rect x="10" y="22" width="44" height="30" rx="6" fill="url(#giftBox)"/>
                                        <rect x="29" y="16" width="6" height="36" rx="3" fill="url(#giftRibbon)"/>
                                        <rect x="12" y="30" width="40" height="6" fill="rgba(255,255,255,0.18)"/>
                                        <path d="M24 19C22 16 21 13 23 11C25 9 28 10 30 12C31 13 32 15 32 16"
                                              stroke="#fde68a" strokeWidth="3" strokeLinecap="round"/>
                                        <path d="M40 19C42 16 43 13 41 11C39 9 36 10 34 12C33 13 32 15 32 16"
                                              stroke="#fde68a" strokeWidth="3" strokeLinecap="round"/>
                                    </svg>


                                    <div className={"absolute -left-5 -top-5 -rotate-12"}>
                                        {/*  آیکون گیفت بالا چپ */}
                                        <svg
                                            style={{filter: "drop-shadow(0 0 8px white)"}}
                                            className="w-9 h-9 border-y-2 shadow-lg rounded-lg backdrop-blur-sm bg-[#ffffff3b]"
                                            viewBox="0 0 64 64" fill="none"
                                            xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                            <defs>
                                                <linearGradient id="giftBox" x1="0" y1="0" x2="1" y2="1">
                                                    <stop offset="0%" stopColor="#f97316"/>
                                                    <stop offset="100%" stopColor="#ec4899"/>
                                                </linearGradient>
                                                <linearGradient id="giftRibbon" x1="0" y1="0" x2="1" y2="1">
                                                    <stop offset="0%" stopColor="#facc15"/>
                                                    <stop offset="100%" stopColor="#eab308"/>
                                                </linearGradient>
                                            </defs>
                                            <rect x="10" y="22" width="44" height="30" rx="6" fill="url(#giftBox)"/>
                                            <rect x="29" y="16" width="6" height="36" rx="3" fill="url(#giftRibbon)"/>
                                            <rect x="12" y="30" width="40" height="6" fill="rgba(255,255,255,0.18)"/>
                                            <path d="M24 19C22 16 21 13 23 11C25 9 28 10 30 12C31 13 32 15 32 16"
                                                  stroke="#fde68a" strokeWidth="3" strokeLinecap="round"/>
                                            <path d="M40 19C42 16 43 13 41 11C39 9 36 10 34 12C33 13 32 15 32 16"
                                                  stroke="#fde68a" strokeWidth="3" strokeLinecap="round"/>
                                        </svg>

                                    </div>

                                    <div className={"absolute -left-5 -bottom-5 -rotate-12"}>
                                        {/* آیکون گیفت پایین چپ */}
                                        <svg
                                            style={{filter: "drop-shadow(0 0 8px white)"}}
                                            className="w-9 h-9 border-y-2 shadow-lg rounded-lg backdrop-blur-sm bg-[#ffffff3b]"
                                            viewBox="0 0 64 64" fill="none"
                                            xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                            <defs>
                                                <linearGradient id="giftBox" x1="0" y1="0" x2="1" y2="1">
                                                    <stop offset="0%" stopColor="#f97316"/>
                                                    <stop offset="100%" stopColor="#ec4899"/>
                                                </linearGradient>
                                                <linearGradient id="giftRibbon" x1="0" y1="0" x2="1" y2="1">
                                                    <stop offset="0%" stopColor="#facc15"/>
                                                    <stop offset="100%" stopColor="#eab308"/>
                                                </linearGradient>
                                            </defs>
                                            <rect x="10" y="22" width="44" height="30" rx="6" fill="url(#giftBox)"/>
                                            <rect x="29" y="16" width="6" height="36" rx="3" fill="url(#giftRibbon)"/>
                                            <rect x="12" y="30" width="40" height="6" fill="rgba(255,255,255,0.18)"/>
                                            <path d="M24 19C22 16 21 13 23 11C25 9 28 10 30 12C31 13 32 15 32 16"
                                                  stroke="#fde68a" strokeWidth="3" strokeLinecap="round"/>
                                            <path d="M40 19C42 16 43 13 41 11C39 9 36 10 34 12C33 13 32 15 32 16"
                                                  stroke="#fde68a" strokeWidth="3" strokeLinecap="round"/>
                                        </svg>

                                    </div>


                                </div>

                                {/* تایمر داخل باکس */}
                                <div className="flex flex-col items-center gap-5 mb-2">
                                    <div className="relative w-[180px] h-[180px]">
                                        <Timer start={start} setShowForm={setShowForm} showForm={showForm}/>
                                    </div>
                                </div>

                                {/* توضیحات زیر تایمر */}
                                <p className="text-[12px] leading-[22px] text-black mb-4 text-justify">
                                    کد جایزه داری؟ روی دکمه شروع کلیک کنید و منتظر بمانید.
                                </p>

                                {/* دکمه شروع */}
                                <button
                                    style={{boxShadow: "inset rgb(255 255 255 / 40%) -1px 1px 10px 0px"}}
                                    disabled={start}
                                    onClick={() => setStart(true)}
                                    className={classes(
                                        "flex items-center justify-center sm:justify-center w-full sm:w-[129px] h-9 rounded-lg border border-solid border-[#E2E2E2] gap-[15px] text-sm px-4 sm:px-0 mt-3 glass text-[#fafafa]",
                                        start ? "opacity-80" : ""
                                    )}
                                >
                                    {start ? "منتظر بمانید..." : "شروع"}
                                </button>
                            </div>
                        </div>
                    </>
                )}

            </div>
        </section>

    )
}

export default PrizeSection


