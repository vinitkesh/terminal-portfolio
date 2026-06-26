import Terminal from '../components/hero/Terminal.jsx';
import Socials from '../Socials';
import TerminalMobile from '../components/hero/TerminalMobile.jsx';
import Topbar from '../components/common/topbar.jsx';
import Bottombar from '../components/bottombar';
import ExplorerSection from '../components/ExplorerSection';
import ContactSection from '../components/ContactSection';
import ResumeButton from '../components/ResumeButton';
import {
  projects,
  otherProjects,
  experience,
  otherExperience,
  contact,
} from '../portfolioData';

const HomePage = () => (
  <div className="content bg-[#A7AFD4] relative overflow-clip">
    <div className="bg-img absolute"></div>

    <div className="hero w-screen max-h-screen relative overflow-x-clip overflow-clip">
      <div className="App max-h-screen min-h-screen overflow-clip flex items-center justify-center flex-col gap-0">
        <Topbar />
        <Terminal />
        <TerminalMobile />
        <Socials />
        <ResumeButton resume={contact.resume} />
      </div>
    </div>
    <ExplorerSection
      experience={experience}
      otherExperience={otherExperience}
      projects={projects}
      otherProjects={otherProjects}
    />
    <ContactSection contact={contact} />
    <Bottombar />
  </div>
);

export default HomePage;
