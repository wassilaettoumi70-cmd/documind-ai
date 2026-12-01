import WelcomeHeader from "../components/dashboard/WelcomeHeader";
import UploadZone from "../components/dashboard/UploadZone";
import DocumentPreview from "../components/document/DocumentPreview";
import DocumentTabs from "../components/document/DocumentTabs";
import { currentDocument } from "../data/mockData";

function Home() {
  return (
    <div>
      <WelcomeHeader />
      <UploadZone />

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_3fr] gap-8">
        <DocumentPreview document={currentDocument} />
        <DocumentTabs document={currentDocument} />
      </div>
    </div>
  );
}

export default Home;