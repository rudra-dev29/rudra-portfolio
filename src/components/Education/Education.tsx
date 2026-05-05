import React from 'react';
import {
    VerticalTimeline,
    VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { education } from '../../Constant';

function Education() {     

    return (        
        <>
        <section id="education">
            <h1 className='SkillsHeading' style={{marginTop:'100px'}}> My <b> Education </b> </h1>
            <div className="App" style={{marginTop:'60px',minHeight:'70vh'}}>
                <VerticalTimeline>
                    {education.map((t, i) => {
                        const contentStyle =            
                { background: 'rgb(33, 150, 243)', color: '#fff' }                
                        const arrowStyle =            i === 0
                ? { borderRight: '7px solid  rgb(33, 150, 243)' }
                : undefined;
                        return (
                            <VerticalTimelineElement
                                key={i}
                                className="vertical-timeline-element--work text-primary"
                                contentStyle={contentStyle}
                                contentArrowStyle={arrowStyle}
                                date={t.date}
                                {...t.icon}
                            >
                                {t.title ? (
                                    <React.Fragment>
                                        <h3 className="vertical-timeline-element-title">{t.title}</h3>
                                        {t.subtitle && (
                                            <h4 className="vertical-timeline-element-subtitle">
                                                {t.subtitle}
                                            </h4>
                                        )}
                                        {t.desc && <p>{t.desc}</p>}
                                    </React.Fragment>
                                ) : undefined}
                            </VerticalTimelineElement>
                        );
                    })}
                </VerticalTimeline>
            </div>
            </section>
        </>
    );
}

export default Education;
