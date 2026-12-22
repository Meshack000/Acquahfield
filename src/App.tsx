import { Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Achievements from "@/pages/Achievments";
import Academics from "@/pages/Academics";
import NewsEvents from "@/pages/NewsEvents";
import Admissions from "@/pages/Admissions";
import Contact from "@/pages/Contact";
import Gallery from "@/pages/Gallery";
import Programmes from "@/Programmes";
import SmartTribeCompetition from "@/pages/SmartTribeCompetition";
import Staff from "@/pages/Staff";
import CampusLife from "@/pages/CampusLife";
import NotFound from "@/pages/NotFound";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Gallery from "@/pages/Gallery";
import { CrechePage, JhsPage, KgPage, PrimaryPage } from "@/pages/AcademicsSubPages";
import {
  ApplyPage,
  ClubsPage,
  FeesPage,
  HistoryPage,
  LeadershipPage,
  MissionPage,
  RequirementsPage,
  SportsPage,
} from "@/pages/HubSubPages";

function CampusGalleryPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Campus Life", to: "/campus-life" }, { label: "Gallery" }]} />
      <Gallery />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="about/mission" element={<MissionPage />} />
        <Route path="about/leadership" element={<LeadershipPage />} />
        <Route path="about/history" element={<HistoryPage />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="academics" element={<Academics />} />
        <Route path="academics/creche" element={<CrechePage />} />
        <Route path="academics/kg" element={<KgPage />} />
        <Route path="academics/primary" element={<PrimaryPage />} />
        <Route path="academics/jhs" element={<JhsPage />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="admissions/requirements" element={<RequirementsPage />} />
        <Route path="admissions/fees" element={<FeesPage />} />
        <Route path="admissions/apply" element={<ApplyPage />} />
        <Route path="campus-life" element={<CampusLife />} />
        <Route path="campus-life/sports" element={<SportsPage />} />
        <Route path="campus-life/clubs" element={<ClubsPage />} />
        <Route path="campus-life/gallery" element={<CampusGalleryPage />} />
        <Route path="news-events" element={<NewsEvents />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="programmes" element={<Programmes />} />
        <Route path="smarttribe-competition" element={<SmartTribeCompetition />} />
        <Route path="staff" element={<Staff />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}