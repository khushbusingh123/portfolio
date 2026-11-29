import React, { useState } from 'react';
import './MyWork.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import my_work_data from '../../assets/mywork_data copy';
import arrow_icon from '../../assets/arrow_icon.svg';

const MyWork = () => {
  const [showAll, setShowAll] = useState(true);
  const visibleWorks = showAll ? my_work_data : my_work_data.slice(0, 6);

  return (
    <div id='work' className='mywork'>
      <div className="mywork-title">
        <h1>My Latest Work</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <div className="mywork-container">
        {visibleWorks.map((work, index) => (
          <div key={work.w_no ?? index} className="work-item">
            {work.w_link ? (
              <a
                href={work.w_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${work.w_name}`}
                className="work-link"
              >
                <img
                  src={work.w_img}
                  alt={work.w_name}
                  className="clickable-image"
                />
                {work.w_name && (
                  <div className="work-caption">
                    <span>{work.w_name}</span>
                  </div>
                )}
              </a>
            ) : (
              <>
                <img
                  src={work.w_img}
                  alt={work.w_name}
                  className="clickable-image"
                />
                {work.w_name && (
                  <div className="work-caption">
                    <span>{work.w_name}</span>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {my_work_data.length > 6 && (
        <div
          className="mywork-showmore"
          onClick={() => setShowAll((prev) => !prev)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setShowAll((prev) => !prev);
            }
          }}
        >
          <p>{showAll ? 'Show Less' : 'Show More'}</p>
          <img src={arrow_icon} alt="" />
        </div>
      )}
    </div>
  );
};

export default MyWork;