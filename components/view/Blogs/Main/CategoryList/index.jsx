import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

function CategoryList({ categoryList }) {
  return (
    <section>
      <h3 className="text-title text-base sm:text-[25px] font-bold center gap-1.5 sm:gap-[19px] mb-5 sm:mb-[30px]">
        <i className="block rounded-[3px] bg-[#2860E6] w-2.5 h-2.5 sm:w-3.5 sm:h-3.5"></i>
        دسته بندی مقالات
      </h3>
      <ul>
        {categoryList?.slice(0, 6)?.map((e, i) => (
          <li key={e?.id} className="mb-[11px] sm:mb-3 last:mb-0">
            <Link
              href={`/blog/list/${e?.slug}`}
              className="block h-[79px] w-full rounded-[9px] overflow-hidden relative group hover:opacity-80"
              style={{
                backgroundImage: "url('/images/category-image.jpg')",
                backgroundSize: `180%`,
                backgroundPosition: `0px -${i * 88}px`,
              }}
            >
              <div className="absolute bg-[#00000066] top-0 left-0 w-full h-full full-center px-6">
                <div className="center-between max-w-[368px] w-full">
                  <div className="text-[#fff] font-semibold text-[15px] sm:text-[19px]">
                    {e?.name}
                  </div>
                  <div className="bg-[#FFFFFF4A] rounded-full w-[31px] sm:w-[33px] h-[31px] sm:h-[33px] full-center text-[#fff] text-[13px] sm:text-base">
                    {e?.count}
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CategoryList;
