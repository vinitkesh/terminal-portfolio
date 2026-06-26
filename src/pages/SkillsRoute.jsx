import Bottombar from '../components/bottombar';
import SkillsPage from '../components/SkillsPage';
import { projects, otherProjects, skills, experience, otherExperience } from '../portfolioData';

const SkillsRoute = () => (
  <div className="content bg-[#A7AFD4] relative overflow-clip min-h-screen">
    <div className="bg-img absolute"></div>
    <SkillsPage
      projects={[...projects, ...otherProjects]}
      experiences={[...experience, ...otherExperience]}
      skills={skills}
    />
    <Bottombar />
  </div>
);

export default SkillsRoute;
