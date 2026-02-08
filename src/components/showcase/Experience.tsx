import React from 'react';
import ResumeDownload from './ResumeDownload';

export interface ExperienceProps {}

const Experience: React.FC<ExperienceProps> = (props) => {
    return (
        <div className="site-page-content">
            <ResumeDownload />
            <div style={styles.headerContainer}>
                <div style={styles.header}>
                    <div style={styles.headerRow}>
                        <h1>Great Lakes Institute of Management</h1>
                        {/* <a
                            rel="noreferrer"
                            target="_blank"
                            href={''}
                        >
                            <h4>www.greatlakes.edu.in</h4>
                        </a> */}
                    </div>
                    <div style={styles.headerRow}>
                        <h3>PGP in Data Science (Gen AI Specialization) Candidate</h3>
                        <b>
                            <p>2025 – 2026</p>
                        </b>
                    </div>
                </div>
            </div>
            <div className="text-block">
                <p>
                    Key Achievements:
                </p>
                <br />
                <ul>
                    <li>
                        <p>
                            Designed and implemented scalable RAG-based AI systems for enterprise knowledge retrieval
                        </p>
                    </li>
                    <li>
                        <p>
                            Built cloud-based ETL and data warehouse pipelines using modern data engineering practices
                        </p>
                    </li>
                    <li>
                        <p>
                            Developed machine learning models for predictive analytics including churn and conversion forecasting
                        </p>
                    </li>
                    <li>
                        <p>
                            Engineered LLM-powered applications using embeddings, vector search, and multi-query retrieval
                        </p>
                    </li>
                    <li>
                        <p>
                            Worked with AWS data infrastructure (S3, Redshift) for large-scale data processing
                        </p>
                    </li>
                    <li>
                        <p>
                            Applied GenAI techniques to real-world business problem-solving scenarios
                        </p>
                    </li>
                    <li>
                        <p>
                             Focused on translating complex datasets into decision intelligence and actionable insights
                        </p>
                    </li>
                </ul>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    header: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
    },
    skillRow: {
        flex: 1,
        justifyContent: 'space-between',
    },
    skillName: {
        minWidth: 56,
    },
    skill: {
        flex: 1,
        padding: 8,
        alignItems: 'center',
    },
    progressBar: {
        flex: 1,
        background: 'red',
        marginLeft: 8,
        height: 8,
    },
    hoverLogo: {
        height: 32,
        marginBottom: 16,
    },
    headerContainer: {
        alignItems: 'flex-end',
        width: '100%',
        justifyContent: 'center',
    },
    hoverText: {
        marginBottom: 8,
    },
    indent: {
        marginLeft: 24,
    },
    headerRow: {
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    row: {
        display: 'flex',
        justifyContent: 'space-between',
    },
};

export default Experience;
