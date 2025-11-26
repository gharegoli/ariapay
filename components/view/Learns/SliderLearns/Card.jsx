import classes from "hooks/classes";
import Image from "next/image";
import Link from "next/link";

const getLastSlug = (paths, index = 2) => {
  const arrayPaths = paths?.split("/");

  console.log(arrayPaths);
  return arrayPaths[index];
};

function CardLearn({ data, showDes = true }) {
  const type = getLastSlug(data?.link, 1);

  return (
    <div className="fade-in shadow-[0px 8.47px 69.86px 0px #0000000A] rounded-[7px] sm:rounded-lg border border-solid border-[#D9D9D9] dark:border-opacity-0 bg-white px-3 sm:px-3 py-3 block group hover:opacity-80">
      <div className="relative overflow-hidden rounded-[5px] sm:rounded-md">
        <Link href={`${data?.link}`}>
          <Image
            src={data?.image_full}
            alt={data?.title}
            width={50}
            height={50}
            layout="responsive"
            className="group-hover:scale-110 rounded-[5px] sm:rounded-md object-cover"
            objectFit="cover"
          />
        </Link>
        {data?.categories?.length && getLastSlug(data?.categories[0]?.link) ? (
          <Link
            href={type + "/list/" + getLastSlug(data?.categories[0]?.link)}
            className="text-[#fff] text-xs font-bold bg-[#1955E5] dark:bg-[#1A45AC] rounded-[9px] px-[11px] py-[7px] absolute top-4 right-3.5"
          >
            {data?.categories[0]?.title}
          </Link>
        ) : null}
      </div>
      <Link href={`${data?.link}`}>
        <h2 className="truncate  text-[#3B3B3B] dark:text-[#EBEBEB] font-bold text-[13px] sm:text-[15px] text-justify leading-[27px] mt-[14px] sm:mt-4 tracking-2=">
          {data?.title}
        </h2>
      </Link>
      {showDes && (
        <div className="text-[#585858] dark:text-[#F1F1F1] text-[10px] sm:text-[13px] leading-[22px] sm:leading-[27px] mt-2 sm:mt-2.5 mb-[7px]">
          {data?.excerpt?.slice(0, 130)}...
        </div>
      )}
      <div className={classes("center-between", !showDes ? "mt-2.5" : "mt-0")}>
        <span className="text-[#3B3B3B] dark:text-[#EBEBEB] text-[11px]">
          {new Date(data?.last_date)?.toLocaleDateString("fa-IR", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>

        <Link
          href={data?.link}
          className="full-center bg-[#ECF2FF] dark:bg-[#2E4ACF] rounded-lg w-[102px] sm:w-[122px] h-[34px] text-[#2860E6] dark:text-[#FFFFFF] font-normal text-[13px]"
        >
          خواندن مطلب
        </Link>
      </div>
    </div>
  );
}

export default CardLearn;
