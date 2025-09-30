import React, { useState } from 'react';
import ToolDial from './Tooldial';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Toolsection.css';
import ToolDescription from './Tooldescription';

const ToolSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4"><b>Tools Used</b></h1> 
      <div className="row justify-content-center align-items-center">
        {/* Skill Dial */}
        <div className="col-12 col-md-6 d-flex justify-content-center mb-4 mb-md-0">
          <ToolDial onHoverSkill={setHoveredSkill} />
        </div>
        <div className="col-12 col-md-4 d-flex justify-content-center">
          <ToolDescription skill={hoveredSkill} />
        </div>
      </div>
    </div>
  );
};

export default ToolSection;
