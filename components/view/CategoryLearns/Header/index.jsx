import Breadcrumb from "components/common/Breadcrumb";
import Search from "components/view/Learns/Header/Search";
import dynamic from "next/dynamic";

const IconCard = dynamic(() => import("icons/IconCard.svg"), { ssr: false });

function Header() {
  return (
    <header className="bg-[#E3ECFF] dark:bg-[#091D4E] w-full -mt-5 relative pb-3 z-10">
      <div className="z-10 absolute top-1 left-2/4 -translate-x-2/4 max-w-[1359px] w-full">
        <Breadcrumb list={[{ text: "آموزش های آریاپی", href: "#" }]} />
      </div>
      <div className="container fade-in min-h-[389px] full-center pt-11 sm:pt-0">
        <div className="full-center flex-col pb-10 lg:pb-0 h-full w-full">
          <IconCard />
          <h1 className="text-[#363636] dark:text-[#F8F8F8] font-semibold text-[19px] sm:text-[29px] text-center sm:text-center mt-6">
            آموزش های تخصصی و عمومی آریاپی
          </h1>
          <p className="text-xs sm:text-[18px] text-[#585858] dark:text-[#E4E4E4] leading-[25px] sm:leading-[27px] mt-4 sm:mt-6 lg:mt-[22px] text-justify sm:text-center max-w-[1111px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و
            کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی
            در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را
            می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی
            الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد. در این
            صورت می توان امید داشت که تمام و دشواری موجود
          </p>
        </div>
      </div>
      <Search />
    </header>
  );
}

export default Header;
