// import SectionVideo from "components/common/SectionVideo";
import CardsAriapay from "./CardsAriapay";
import RelatedServices from "./RelatedServices";
import SteepsBuy from "components/common/SteepsBuy";
import FaqsAndComments from "components/common/FaqsAndComments";
import BannerHotel from "components/common/Banners/Hotel";
import HeaderAndForm from "./HeaderAndForm";
import ContentSection from "components/common/Content";
import FormVritualNumber from "./FormVritualNumber";
import ListGiftCards from "./ListGiftCards";
import SingleGiftCard from "./SingleGiftCard";
import PrizeSection from "components/common/PrizeSection";
import {useEffect, useState} from "react";
import useIsFromGoogle from "../../../hooks/useIsFromGoogle";

function SingleServicesPage({ pageData }) {
  console.log("pageData>", pageData);
    const isFromGoogle = useIsFromGoogle();
  return (
    <>
      <HeaderAndForm data={pageData} />
      <CardsAriapay />
      {pageData?.id === 468 && <FormVritualNumber />}
      {pageData?.id === 828 && <ListGiftCards />}
      <SingleGiftCard title={pageData?.title} />
      {/* <SectionVideo showBg code={pageData?.custom_fields?.video_youtube} /> */}
      <ContentSection content={pageData?.content} />
      <RelatedServices
        similar_services={pageData?.custom_fields?.similar_services}
      />
      <SteepsBuy />
      <FaqsAndComments
        sendComment={true}
        id_page={pageData?.id}
        comments={pageData?.comments}
      />
        {isFromGoogle &&
            <PrizeSection pageData={pageData} />
        }
      <BannerHotel nameBanner="adds_service" />
    </>
  );
}

export default SingleServicesPage;
