import Header from "./Header";
import dynamic from "next/dynamic";
const ListCompony = dynamic(() => import("./ListCompony"), { ssr: false });
const Services = dynamic(() => import("./Services"), { ssr: false });
const ServicesSlider = dynamic(() => import("./ServicesSlider"), {
  ssr: false,
});
const NewServices = dynamic(() => import("./NewServices"), { ssr: false });
const SteepsBuy = dynamic(() => import("components/common/SteepsBuy"), {
  ssr: false,
});
const ContentSection = dynamic(() => import("components/common/Content"), {
  ssr: false,
});
const FaqsAndComments = dynamic(
  () => import("components/common/FaqsAndComments"),
  { ssr: false }
);
const BannerHotel = dynamic(() => import("components/common/Banners/Hotel"), {
  ssr: false,
});
// const SectionVideo = dynamic(() => import("components/common/SectionVideo"), {
//   ssr: false,
// });
const OurCompanions = dynamic(() => import("components/common/OurCompanions"), {
  ssr: false,
});
const LastBlogs = dynamic(() => import("components/common/Sliders/LastBlogs"), {
  ssr: false,
});

function Home({ pageData, sliderData }) {
  console.log("pageData-<", pageData);

  return (
    <>
      <Header sliderData={sliderData?.data} />
      <ListCompony />
      <Services />
      <ServicesSlider />
      <NewServices />
      <main>
        <ContentSection
          content={pageData?.content}
          title="آریاپی ارائه دهنده خدمات پرداخت بین الملل"
        />
        <SteepsBuy />
        {/* <SectionVideo code={pageData?.custom_fields?.video_youtube} /> */}
      </main>
      <main>
        <FaqsAndComments comments={pageData?.comments} id_page={pageData?.id} />
        <BannerHotel />
      </main>
      <main>
        <OurCompanions />
        <LastBlogs linkGet={"latest-posts"} />
      </main>
    </>
  );
}

export default Home;
