import SectionVideoBlue from "components/common/SectionVideoBlue";
import Header from "./Header";
import SectionText from "./SectionText";
import SectionContact from "./SectionContact";

function AboutUsPage({ data }) {
  return (
    <>
      <Header data={data?.custom_fields} />
      {/* <SectionText
        data={{
          image: "/images/about-us-section2.png",
          imageDark: "/images/about-us-section2-dark.png",
          title1: "دغدغه‌ی ما",
          title2: "راحت کردن خدمات پرداخت های بین المللی شما.",
        }}
      /> */}

      <article
        className="container mainBlog mt-5"
        dangerouslySetInnerHTML={{ __html: data?.content }}
      ></article>

      {/* <SectionVideoBlue
        code={`<iframe width="560" height="315" src="https://www.youtube.com/embed/2gQGkuE4Dj8?controls=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`}
      />
      <SectionText
        data={{
          image: "/images/about-us-section3.png",
          imageDark: "/images/about-us-section3-dark.png",
          title1: "ماموریت ما",
          title2: "برای شروع، استاندارد باشیم؟!",
          reverse: true,
        }}
      />
      <SectionText
        data={{
          image: "/images/about-us-section4.png",
          imageDark: "/images/about-us-section4-dark.png",
          title1: "داستان ما",
          title2: "کوچک شروع کردیم و بزرگ شدیم...",
        }}
      /> */}
      <SectionContact />
    </>
  );
}

export default AboutUsPage;
