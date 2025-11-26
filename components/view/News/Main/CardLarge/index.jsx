import Image from "next/image";
import Link from "next/link";
///
function CardLarge({ title = null, data }) {
  return (
    <section className="fade-in">
      {title}
      <Link
        href={`${data?.link}`}
        className="relative rounded-[10px] hover:opacity-80"
        title="مشاهده"
      >
        <Image
          src={data?.image_full}
          alt={data?.title}
          width={100}
          height={70}
          layout="responsive"
          className="rounded-[10px] min-h-[428px] sm:min-h-min object-cover"
          priority={true}
          loading="eager"
          sizes="(max-width: 768px) 100vw, (max-width: 1280) 60vw, 30vw"
        />
        <div className="absolute bottom-0 left-0 w-full h-full flex flex-col items-start justify-end px-5 sm:px-6 pb-5 bg-gradient-to-b from-[#15151500] to-[#151515] max-h-[310px] rounded-[10px]">
          {data?.categories?.length ? (
            <div className="text-[#FCE8EC] text-[11px] sm:text-sm font-semibold bg-[#2860E6] px-3.5 py-[9px] rounded-[10px]">
              {data?.categories[0]?.title}
            </div>
          ) : null}

          <div className="text-[#fff] font-semibold text-sm leading-[25px] sm:text-[17px] my-3 font-pinar">
            {data?.title}
          </div>
          <div className="text-[#EBEBEB] font-semibold text-xs sm:text-sm">
            {new Date(data?.last_date)?.toLocaleDateString("fa-IR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
      </Link>
    </section>
  );
}

export default CardLarge;
