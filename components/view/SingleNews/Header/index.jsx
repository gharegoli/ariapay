function Header({ data }) {
  return (
    <header className="container fade-in">
      <h1 className="text-[#1C1C1C] dark:text-[#fff] font-pinar font-semibold text-[15px] sm:text-[21px] my-[17px] leading-[31px] sm:leading-[31px]">
        {data?.title}
      </h1>
      <div className="center">
        <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-[13px] sm:text-[15px]">
          {data?.meta?.author}
        </span>
        <i className="block bg-[#181818] dark:bg-[#ECECEC] w-[3px] h-[3px] rounded-full mx-2.5"></i>
        <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-[13px] sm:text-[15px]">
          {new Date(data?.meta?.published)?.toLocaleDateString("fa-IR", {
            year: "numeric",
            day: "numeric",
            month: "long",
          })}
        </span>

        <i className="block bg-[#181818] dark:bg-[#ECECEC] w-[3px] h-[3px] rounded-full mx-2.5"></i>
        <span className="text-[#3B3B3B] dark:text-[#ECECEC] font-semibold text-[13px] sm:text-[15px]">
          {data?.meta?.comment_count} کامنت
        </span>
      </div>
    </header>
  );
}

export default Header;
