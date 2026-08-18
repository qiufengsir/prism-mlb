import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { HomePage } from "@/pages/HomePage";
import { TeamPage } from "@/pages/TeamPage";
import { WorksPage } from "@/pages/WorksPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { MediaPage } from "@/pages/MediaPage";
import { MemberProfilePage } from "@/pages/MemberProfilePage";
import { WorkDetailPage } from "@/pages/WorkDetailPage";
import { AboutPage } from "@/pages/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:slug" element={<MemberProfilePage />} />
          <Route path="/works" element={<WorksPage />} />
          <Route path="/works/:slug" element={<WorkDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
