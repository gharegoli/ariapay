import SectionContact from "components/view/AboutUs/SectionContact";

function Header() {
  return (
    <header className=" mt-5">
      <h1 className="fade-in container full-center flex-col font-bold text-[18px] sm:text-[32px] text-center leading-[26px] sm:leading-[50px] text-[#323232] dark:text-[#E7E7E7]">
        <strong className="text-[#2860E6] dark:text-[#fff]">
          ارتباط با ما
        </strong>
        کوتاه‌ترین مسیرها برای گفت‌وگو با ما
      </h1>
      <div className="-mt-16 sm:-mt-11">
        <SectionContact />
      </div>
    </header>
  );
}

export default Header;
