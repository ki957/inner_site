import React from 'react';


import { Link } from 'react-router-dom';
import ResumeDownload from './ResumeDownload';

export interface AboutProps {}

const About: React.FC<AboutProps> = (props) => {
    return (
        // add on resize listener
        <div className="site-page-content">
            {/* <img src={me} style={styles.topImage} alt="" /> */}
            <h1 style={{ marginLeft: -16 }}>Welcome</h1>
            <h3>I'm Kishore Venkatraman</h3>
            <br />
            <div className="text-block">
                <p>
                    I’m a Data Science professional focused on building scalable AI systems and data engineering solutions that solve real business problems. I specialize in RAG architectures, machine learning, and cloud-based ETL pipelines, turning complex and unstructured data into reliable decision intelligence. My work sits at the intersection of AI, data infrastructure, and business impact — designing production-ready systems that improve efficiency, automate knowledge workflows, and enable smarter decision-making.
                </p>
                <br />
                <p>
                    Thank you for taking the time to check out my portfolio. I
                    really hope you enjoy exploring it. If you have any questions or comments, feel
                    free to contact me using{' '}
                    <Link to="/contact">this form</Link> 
                </p>
            </div>
            <ResumeDownload />
            <div className="text-block">
                <h3>About Me</h3>
                <br />
                <p>
                    From a young age, I have had a curiosity about how things
                    worked. This naturally led me to become absolutely obsessed
                    with building things. 
                </p>
                <br />


                <div style={{}}>
                    <div
                        style={{
                            flex: 1,
                            textAlign: 'justify',
                            alignSelf: 'center',
                            flexDirection: 'column',
                        }}
                    >
                        <h3>My Hobbies</h3>
                        <br />
                        <p>
                            Outside of work, I enjoy exploring emerging AI tools, experimenting with side tech projects, and understanding how intelligent systems reason and learn. I’m also deeply interested in visualization and design, and how technology and creativity come together to make complex ideas.
                        </p>
                    </div>
                </div>
                <br />
                <br />
                <p>
                    Thanks for reading about me! I hope that you enjoy exploring
                    the rest of my portfolio website and everything it has to
                    offer.
                    Good luck and have fun!
                </p>
                <br />
                <p>
                    If you have any questions or comments I would love to hear
                    them. You can reach me through the{' '}
                    <Link to="/contact">contact page</Link>
                </p>
            </div>
        </div>
    );
};



export default About;
