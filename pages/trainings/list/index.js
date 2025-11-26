import SeoComponent from "components/common/SeoComponent";
import MainLayout from "components/layout/MainLayout";
import CategoryLearnsPage from "components/view/CategoryLearns";

function LearnsByCategory() {
  return (
    <MainLayout>
      <CategoryLearnsPage />
      <SeoComponent pathAddress="trainings/list" />
    </MainLayout>
  );
}

export default LearnsByCategory;
