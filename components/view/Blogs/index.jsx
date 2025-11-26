import React from "react";
import BannersHeader from "./BannersHeader";
import SliderBlogsCategory from "./SliderBlogsCategory";
import LastBlogs from "components/common/Sliders/LastBlogs";
import Main from "./Main";
import BannerHotel from "components/common/Banners/Hotel";
// import LastVideos from "./LastVideos";

function BlogsPage({ pageData }) {
  console.log("data....", pageData?.categoryList?.data);

  return (
    <>
      <BannersHeader banners={pageData?.banners?.data} />
      <SliderBlogsCategory categoryList={pageData?.categoryList?.data} />
      <BannerHotel nameBanner="adds_blog1" />
      {pageData?.categoryList?.data &&
        pageData?.categoryList?.data
          ?.slice(0, 3)
          ?.map((e, i) => (
            <LastBlogs
              key={i}
              mt={i === 0 ? "mt-11" : "mt-0"}
              title={e?.name}
              category_id={e?.id}
            />
          ))}

      <Main categoryList={pageData?.categoryList?.data} />
      {/* <LastVideos /> */}
    </>
  );
}

export default BlogsPage;
