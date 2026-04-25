import "./AnalyticSummary.css";
import { motion } from "framer-motion";

const AnalyticSummary = () => {
  return (
    <div className="video-marketing-container">
      <p>
        Our <span>Sports Intelligence</span> Performance Snapshot
      </p>
      <p className="analytic-para">
        From coaching reports to audience insight, AthlaMetric supports modern
        sports organizations with practical analytics systems that make faster,
        clearer decisions possible.
      </p>
      <div className="stats-container">
        <motion.div
          className="stat-box"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2>10+</h2>
          <p>Analytics Modules Ready To Deploy</p>
        </motion.div>
        <motion.div
          className="stat-box highlighted"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>40%</h2>
          <p>Faster Reporting Workflows For Sports Operations</p>
        </motion.div>
        <motion.div
          className="stat-box"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2>Multi</h2>
          <p>Sport Support Across Team, Academy and Media Use Cases</p>
        </motion.div>
        <motion.div
          className="stat-box highlighted"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <h2>99.9%</h2>
          <p>Reliable Delivery For Dashboards And Reporting Pipelines</p>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticSummary;
