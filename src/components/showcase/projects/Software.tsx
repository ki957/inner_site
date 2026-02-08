import React from 'react';
import ResumeDownload from '../ResumeDownload';

export interface SoftwareProjectsProps {}

const SoftwareProjects: React.FC<SoftwareProjectsProps> = (props) => {
    return (
        <div className="site-page-content">
            <h1>Software</h1>
            <h3>Projects</h3>
            <br />
            <p>
                Below are some of my favorite software projects I have worked on
                over the last few years.
            </p>
            <br />
            <ResumeDownload />
            <br />
            <div className="text-block">
                <h2>Project 1: Enterprise Knowledge Retrieval System (RAG)</h2>
                <br />
                <p>
                    An AI-powered knowledge system designed to eliminate information silos in organizations. Built using Retrieval-Augmented Generation with vector search and multi-query retrieval to extract precise context from unstructured documents. Improves response accuracy and significantly reduces manual document search time for internal teams.
                </p>
                <br />
                <p>
                    <b>Link:</b> <a rel="noreferrer" target="_blank" href="https://github.com/ki957/Ask-Docs-">https://github.com/ki957/Ask-Docs-</a>
                </p>
            </div>

            <div className="text-block">
                <h2>Project 2: Scalable Data Warehouse & ETL Infrastructure</h2>
                <br />
                <p>
                    A cloud-based data engineering solution that centralizes fragmented business data. Designed an AWS S3 data lake integrated with Redshift and PostgreSQL, supported by automated Airflow ETL pipelines to ensure reliable, consistent data flow. Provides a single source of truth for analytics and reporting.
                </p>
                <br />
                <p>
                    <b>Link:</b> (Add repository URL when available)
                </p>
            </div>

            <div className="text-block">
                <h2>Project 3: Predictive Customer Conversion Engine</h2>
                <br />
                <p>
                    A machine learning system that identifies high-potential and at-risk customers using behavioral data. Implemented XGBoost and Logistic Regression models for churn and conversion prediction, enabling targeted marketing strategies and improved customer retention.
                </p>
                <br />
                <p>
                    <b>Link:</b> <a rel="noreferrer" target="_blank" href="https://github.com/ki957/Data_Engineering">https://github.com/ki957/Data_Engineering</a>
                </p>
            </div>

            <div className="text-block">
                <h2>Project 4: KeywordIQ — AI-Powered SEO Intelligence Tool</h2>
                <br />
                <p>
                    An AI-driven SEO analytics tool that evaluates keyword competitiveness and search intent. Uses LLM-based agents to analyze ranking difficulty and content gaps, generating data-backed content strategies that improve organic visibility and reduce dependence on paid advertising.
                </p>
                <br />
                <p>
                    <b>Link:</b> <a rel="noreferrer" target="_blank" href="https://github.com/ki957/seo-tool/tree/main/KeywordIQ">https://github.com/ki957/seo-tool/tree/main/KeywordIQ</a>
                </p>
            </div>

            <ResumeDownload />
        </div>
    );
};



export default SoftwareProjects;
