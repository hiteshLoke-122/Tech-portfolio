import React from 'react';
import './Skilldescription.css';

const SkillDescription = ({ skill }) => {
  if (!skill) {
    return (
      <div className="skill-description p-3 text-center">
        Explore my technical expertise. Hover over a skill to discover my proficiency and experience in each technology.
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

export default SkillDescription;
