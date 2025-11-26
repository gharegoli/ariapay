import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import CategoryLearnsPage from "components/view/CategoryLearns";
import { useRouter } from "next/router";

function LearnsByCategory() {

const {query} = useRouter()

  return (
    <MainLayout>
      <CategoryLearnsPage />
      <SeoComponent pathAddress={`trainings/list/${query?.term_slug}`} />
    </MainLayout>
  );
}

export default LearnsByCategory;
