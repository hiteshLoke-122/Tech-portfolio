import './App.css';
import Contactme from './Contactmepart/Contactme';
import SkillSection from './Skills/Skillsection';
import ToolSection from './Toolsused/Toolsection';

function App() {
  return (
    <div className="Maincontainer">
      <ToolSection />
      <SkillSection />
      <Contactme />
    </div>
  );
}

export default App;

