import Image from "next/image";
import Link from "next/link";

function TopSidebar({ showCard = true, data }) {
  const dataOne = data?.length ? data[0] : null;
  const list = data?.length ? data?.slice(1, 3) : null;

  return (
    <>
      {showCard && (
        <section className="fade-in">
          <div className="center-between">
            <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[17px] font-pinar gap-[9px] center">
              <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
              {dataOne?.categories?.length
                ? dataOne?.categories[0]?.title
                : "مقالات"}
            </div>
            <Link
              title="مشاهده همه"
              aria-label="مشاهده همه"
              href={`/news/list`}
              className="full-center text-[#1C1C1C] font-semibold text-sm w-[105px] h-[35px] rounded-[10px] bg-[#EBEBEB] hover:bg-[#d1d1d1] dark:bg-[#2860E6] dark:hover:bg-[#2151c0] glass dark:text-[#fff]"
            >
              مشاهده همه
            </Link>
          </div>
          <Link
            href={`${dataOne?.link}`}
            className="group mt-[15px] block hover:opacity-90"
          >
            <div className="block relative overflow-hidden rounded-[10px]">
              <Image
                src={dataOne?.image_full}
                alt={dataOne?.title}
                width={100}
                height={100}
                layout="responsive"
                className="group-hover:scale-110"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 25vw, 15vw"
              />
              {dataOne?.categories?.length ? (
                <div className="text-[#FCE8EC] text-sm font-semibold bg-[#2860E6] px-3.5 py-[9px] absolute bottom-4 right-4 rounded-[10px]">
                  {dataOne?.categories[0]?.title}
                </div>
              ) : null}
            </div>
            <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[15px] mb-3 mt-[11px]">
              {dataOne?.title}
            </div>
            <div className="text-[#3B3B3B] dark:text-[#D3D3D3] font-semibold text-sm">
              {new Date(dataOne?.last_date)?.toLocaleDateString("fa-IR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </Link>
        </section>
      )}
      <section className="fade-in">
        {!showCard && (
          <div className="center-between mt-7 mb-[15px]">
            <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-[17px] font-pinar gap-[9px] center">
              <div className="w-[4px] h-[27px] bg-[#2860E6] rounded-[3px]"></div>
              سرور مجازی
            </div>
            <button className="full-center text-[#1C1C1C] font-semibold text-sm w-[105px] h-[35px] rounded-[10px] bg-[#EBEBEB] hover:bg-[#d1d1d1] dark:bg-[#2860E6] dark:hover:bg-[#2151c0] glass dark:text-[#fff]">
              مشاهده همه
            </button>
          </div>
        )}
        {showCard && (
          <i className="bg-[#BFBFBF] dark:bg-[#2A2A2A] h-[1px] w-full rounded-sm block my-[15px]"></i>
        )}
        <ul>
          {list?.map((e, i) => (
            <li key={e?.id}>
              <Link
                title="مشاهده"
                aria-label="مشاهده"
                className="center gap-[11px] px-0.5 hover:opacity-80"
                href={`${e?.link}`}
              >
                <Image
                  src={e?.image_full}
                  alt={e?.title}
                  width={99}
                  height={90}
                  layout="fixed"
                  className="rounded-[10px]"
                  sizes="(max-width: 768px) 15vw, (max-width: 1200px) 10vw, 5vw"
                />
                <div>
                  {e?.categories?.length ? (
                    <div className="text-[#2860E6] font-semibold text-sm">
                      {e?.categories[0]?.title}
                    </div>
                  ) : null}

                  <div className="text-[#1C1C1C] dark:text-[#ECECEC] font-semibold text-sm leading-[18px] mt-[3px] text-justify">
                    {e?.title}
                  </div>
                </div>
              </Link>
              {i !== list?.length - 1 && (
                <i className="bg-[#BFBFBF] dark:bg-[#2A2A2A] h-[1px] w-full rounded-sm block my-[15px]"></i>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default TopSidebar;
