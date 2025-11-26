import axios from "axios";
import useFetcher from "hooks/useFetcher";
import handelErrors from "hooks/useFetcher/handelErrors";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

function ListGiftCards() {
  const [gifts, setGifts] = useState([]);

  useEffect(() => {
    const handelList = async () => {
      try {
        const res = await axios.get(
          "https://panel.ariapay.me/api/wordpress-v2/gift-cart"
        );

        if (res?.status === 200) {
          setGifts(res?.data?.data);
        }
      } catch (err) {
        handelErrors(err?.response);
      }
    };
    handelList();
  }, []);

  return (
    <section className="mt-20 container">
      <div className="text-title font-bold text-2xl sm:text-3xl text-center mx-auto opacity-90 mb-10">
        گیفت‌کارت مورد نظر را انتخاب کنید
      </div>
      <div className="grid grid-cols-12 gap-x-4 lg:gap-x-7 gap-y-5 sm:gap-y-9">
        {gifts?.map((e, i) => (
          <Link
            href={e?.wp_slug}
            key={i}
            className="col-span-6 sm:col-span-4 2md:col-span-3 hover:opacity-75"
          >
            <Image
              src={e?.image}
              alt={e?.name}
              layout="responsive"
              width={150}
              height={100}
              className="rounded-xl sm:rounded-3xl"
            />
            <div className="text-center text-sm sm:text-base font-semibold text-des dark:text-[#eee] mt-3 sm:mt-3.5 ">
              {e?.name}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default ListGiftCards;
