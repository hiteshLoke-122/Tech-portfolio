import React from 'react';
import './Tooldescription.css';

const ToolDescription = ({ skill }) => {
  if (!skill) {
    return (
      <div className="skill-description p-3 text-center">
        Explore the Tools used. Hover over a Tool to discover my working experience in each tool.
      </div>
    );
  }

  return (
    <div className="skill-description p-3">
      {/* Skill Name & Percentage */}
      <div className="d-flex justify-content-between align-items-center mb-2 skill-header">
        <span className="skill-name">{skill.content}</span>
        <span className="skill-percentage">{skill.percentage}%</span>
      </div>

      {/* Horizontal Progress Bar */}
      <div className="skill-bar mb-3">
        <div
          className="skill-fill"
          style={{ width: `${skill.percentage}%`, backgroundColor: skill.color }}
        ></div>
      </div>

      {/* Skill Description */}
      <p className="skill-text">{skill.description}</p>
    </div>
  );
};

export default ToolDescription;
