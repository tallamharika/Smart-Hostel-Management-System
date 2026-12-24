import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBrain, FaChartLine, FaCommentDots, FaDatabase, FaExclamationCircle, FaRegLightbulb } from "react-icons/fa";

export default function SmartInsights() {
  return <div className="hq-page hq-container hq-interior hq-insights">
    <div className="hq-page-intro hq-insight-intro">
      <div><div className="hq-kicker"><span /> MACHINE LEARNING ROADMAP</div><h1>Intelligence for<br /> <em>better decisions.</em></h1><p>Two planned ML modules will help hostel teams organise complaints and forecast future room availability.</p></div>
      <div className="hq-ml-orbit" aria-hidden="true"><div className="hq-ring hq-ring-one" /><div className="hq-ring hq-ring-two" /><div className="hq-ring hq-ring-three" /><div className="hq-brain"><FaBrain /></div><i className="hq-orbit-node hq-node-one"><FaCommentDots /></i><i className="hq-orbit-node hq-node-two"><FaDatabase /></i><i className="hq-orbit-node hq-node-three"><FaChartLine /></i></div>
    </div>
    <div className="hq-module-grid">
      <article className="hq-module">
        <div className="hq-module-top"><span className="hq-icon"><FaCommentDots /></span><span className="hq-status">Planned module</span></div>
        <h2>Intelligent complaint classification</h2><p>Analyse complaint text to suggest its category, priority and relevant department.</p>
        <div className="hq-example"><small>ILLUSTRATIVE EXAMPLE — NOT A LIVE PREDICTION</small><div className="hq-message">“Water pipe burst in the bathroom.”</div><div className="hq-example-result"><span><FaRegLightbulb /> Plumbing</span><span className="hq-high"><FaExclamationCircle /> High priority</span></div></div>
        <h3>Proposed methods</h3><div className="hq-method-tags"><span>TF-IDF</span><span>Naive Bayes</span><span>Logistic regression</span><span>Linear SVM</span></div>
        <p className="hq-evaluation">Evaluation: accuracy, precision, recall and F1-score.</p>
      </article>
      <article className="hq-module">
        <div className="hq-module-top"><span className="hq-icon"><FaChartLine /></span><span className="hq-status">Planned module</span></div>
        <h2>Room vacancy forecasting</h2><p>Estimate future occupancy and vacancies using suitable historical room allocation and checkout data.</p>
        <div className="hq-example"><small>CONCEPT WORKFLOW — NOT A LIVE FORECAST</small><div className="hq-process"><span><FaDatabase /> Historical data</span><FaArrowRight /><span><FaBrain /> Regression</span><FaArrowRight /><span><FaChartLine /> Forecast</span></div><div className="hq-example-result"><span>Occupancy trends</span><span>Future vacancy</span></div></div>
        <h3>Proposed methods</h3><div className="hq-method-tags"><span>Random Forest regression</span><span>Date-based features</span><span>Baseline comparison</span></div>
        <p className="hq-evaluation">Evaluation: MAE and RMSE on time-ordered test data.</p>
      </article>
    </div>
    <div className="hq-info-note"><FaExclamationCircle /><div><strong>Research and integration in progress</strong><p>These are proposed project capabilities. Training, evaluation and API integration must be completed before they produce real predictions.</p></div></div>
    <Link className="hq-text-link hq-back-link" to="/features">Explore existing platform features <FaArrowRight /></Link>
  </div>;
}
