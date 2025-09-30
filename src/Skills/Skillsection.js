import React, { useState } from 'react';
import SkillDial from './Skilldial';
import SkillDescription from './Skilldescription';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Skillsection.css';

const SkillSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4"><b>Tech Stack</b></h1> 
      <div className="row justify-content-center align-items-center">
        {/* Skill Dial */}
        <div className="col-12 col-md-6 d-flex justify-content-center mb-4 mb-md-0">
          <SkillDial onHoverSkill={setHoveredSkill} />
        </div>

        {/* Skill Description */}
        <div className="col-12 col-md-4 d-flex justify-content-center">
          <SkillDescription skill={hoveredSkill} />
        </div>
      </div>
    </div>
  );
};

export default SkillSection;
