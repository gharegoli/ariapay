import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const IconWrite = dynamic(() => import("icons/IconWrite.svg"), { ssr: false });
const IconDate = dynamic(() => import("icons/IconDate.svg"), { ssr: false });

export const getLastSlug = (paths, index = 2) => {
  const arrayPaths = paths?.split("/");

  console.log(arrayPaths);

  if (!arrayPaths?.length) return null;

  return arrayPaths[index];
};

function Card({ data }) {
  console.log("data=>>>", data);
  const type = getLastSlug(data?.link, 1);

  return (
    <div
      aria-label="مشاهده"
      href={`${data?.link}`}
      className="relative group hover:opacity-90"
    >
      <Link aria-label="مشاهده" href={`${data?.link}`}>
        <Image
          src={data?.image_full || data?.featured_image?.full}
          alt={data?.title}
          width={286}
          height={170}
          layout="fixed"
          className="group-hover:grayscale-[20%] rounded-t-[9px] w-full h-auto min-w-full"
          sizes="20vw"
        />
      </Link>

      {data?.categories?.length && getLastSlug(data?.categories[0]?.link) ? (
        <Link
          href={type + "/list/" + getLastSlug(data?.categories[0]?.link)}
          className="text-[#fff] text-xs font-bold bg-[#1955E5] dark:bg-[#1A45AC] rounded-[9px] px-[11px] py-[7px] absolute top-4 right-3.5"
        >
          {data?.categories[0]?.title || data?.categories[0]?.name}
        </Link>
      ) : null}
      <div className="pt-[13px] bg-[#fff] dark:bg-[#0D2050] rounded-b-lg shadow-[0px_7px_44px_0px_#00000012] flex items-start justify-center flex-col gap-[2px] px-3 pb-4">
        <Link
          aria-label="مشاهده"
          href={`${data?.link}`}
          className="max-w-full block"
        >
          <h2 className="text-[#0D0D0D] dark:text-[#EBEBEB] text-justify text-[15px] truncate max-w-full">
            {data?.title}
          </h2>
        </Link>
        {data?.excerpt && (
          <p className="text-sm text-justify text-des dark:text-[#b8b8b8] mb-3">
            {data?.excerpt?.slice(0, 90)}...
          </p>
        )}
        <div className="center-between w-full">
          <div className="center gap-[7px] text-[#2D2D2D] dark:text-[#D3D3D3] font-semibold text-[13px]">
            <IconWrite className="dark:[&>path]:stroke-[#D3D3D3]" />
            {data?.author}
          </div>
          <div className="center gap-[7px] text-[#2D2D2D] dark:text-[#D3D3D3] font-semibold text-[13px]">
            <IconDate className="[&>*]:stroke-[#2D2D2D] dark:[&>*]:stroke-[#D3D3D3] scale-90" />
            {new Date(data?.last_date || data?.date)?.toLocaleDateString(
              "fa-IR",
              {
                year: "numeric",
                month: "long",
                day: "numeric",
              }
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
