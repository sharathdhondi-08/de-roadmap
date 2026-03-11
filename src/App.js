import { useState } from "react";

const phases = [
  {
    id: "p1",
    phase: "Phase 1",
    title: "Sharpen the Weapons You Already Have",
    duration: "3–4 weeks",
    status: "current",
    color: "#F59E0B",
    icon: "⚔️",
    goal: "You already know SQL & Python basics. Don't re-learn from scratch — go DEEPER and fill the gaps that will be tested in interviews.",
    honest: "Most self-learners spend months on this and still can't write a window function confidently. Don't be that person. Test yourself daily.",
    topics: [
      {
        name: "SQL — Interview Level",
        hours: "~30 hrs",
        priority: "MUST",
        status: "upgrade",
        tasks: [
          { task: "Window functions", why: "ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, SUM OVER — asked in 90% of DE interviews. Practice 20+ problems." },
          { task: "CTEs & subqueries", why: "Write complex queries using WITH clauses. Avoid nested subqueries — use CTEs like a professional." },
          { task: "MERGE / UPSERT", why: "Critical for ETL pipelines — handling insert + update in one statement." },
          { task: "Query optimization", why: "Explain EXPLAIN plans. Know what a full table scan is and how to avoid it." },
          { task: "Practice platform", why: "LeetCode SQL (Medium), StrataScratch (DE-specific), DataLemur — do 3 problems daily." },
        ],
      },
      {
        name: "Python — DE-Specific Skills",
        hours: "~25 hrs",
        priority: "MUST",
        status: "upgrade",
        tasks: [
          { task: "File I/O with real formats", why: "Read/write CSV, JSON, Parquet files using pandas and built-in Python. Every pipeline touches files." },
          { task: "Functions, OOP basics", why: "Write reusable pipeline functions. Understand classes — Airflow operators use OOP heavily." },
          { task: "API calls with requests", why: "GET/POST requests, handling auth, pagination — ingesting data from web APIs is a core DE task." },
          { task: "Error handling & logging", why: "try/except, Python logging module — pipelines in production MUST handle failures gracefully." },
          { task: "Virtual environments", why: "venv, pip, requirements.txt — managing project dependencies like a professional." },
          { task: "pandas for data manipulation", why: "DataFrames, groupby, merge, apply — for small-scale data wrangling before Spark." },
        ],
      },
      {
        name: "Git & GitHub — Non-Negotiable",
        hours: "~8 hrs",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "Core Git workflow", why: "git init, add, commit, push, pull, branch, merge — you WILL be asked this in interviews." },
          { task: "GitHub profile setup", why: "Your GitHub IS your resume for DE roles. Every project you build goes here." },
          { task: "README writing", why: "Every project needs a clear README — what it does, architecture, how to run it." },
          { task: "First commit today", why: "Push something — anything — to GitHub this week. Break the inertia." },
        ],
      },
    ],
  },
  {
    id: "p2",
    phase: "Phase 2",
    title: "Core DE Stack — The Job-Getting Skills",
    duration: "6–8 weeks",
    status: "next",
    color: "#3B82F6",
    icon: "🏗️",
    goal: "These are the exact tools that appear in 80% of Hyderabad DE job descriptions. Learn these and you become interview-eligible.",
    honest: "Raja's course covers Spark/Databricks — stay on it. Add dbt alongside it. These two together are what companies are hiring for right now.",
    topics: [
      {
        name: "PySpark & Databricks (Continue Raja's Course)",
        hours: "~60 hrs",
        priority: "MUST",
        status: "in-progress",
        tasks: [
          { task: "Spark architecture — truly understand it", why: "Driver, executors, DAG, stages, tasks, shuffle. You WILL be asked 'what happens when you run a Spark job?'" },
          { task: "PySpark DataFrames — all core operations", why: "select, filter, withColumn, groupBy, join, agg, union — these are the bread and butter." },
          { task: "Spark SQL", why: "createOrReplaceTempView + sql() — most teams use SQL on Spark, not just DataFrame API." },
          { task: "Reading/writing Parquet & Delta", why: "How to read from S3/ADLS and write to Delta tables — the standard production pattern." },
          { task: "Partitioning & optimization basics", why: "repartition vs coalesce, broadcast joins, caching — asked in mid-level interviews." },
          { task: "Databricks notebooks & clusters", why: "Most Azure DE roles use Databricks — know cluster types, job runs, Unity Catalog basics." },
          { task: "Delta Lake — ACID, Time Travel, MERGE", why: "You're already on this path. Delta Lake is mandatory for Azure DE jobs in India." },
          { task: "Build 2 Spark projects on GitHub", why: "One batch pipeline, one streaming mini-project. Must be on GitHub with README." },
        ],
      },
      {
        name: "dbt (data build tool)",
        hours: "~20 hrs",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "dbt Core setup locally", why: "Install, connect to Snowflake or BigQuery (free tier), run your first model." },
          { task: "Models — staging, intermediate, mart", why: "The 3-layer pattern every company uses. Build all three in your project." },
          { task: "Sources, refs, tests", why: "How dbt tracks data lineage and runs quality checks — this is what interviewers ask." },
          { task: "Incremental models", why: "Processing only new data — critical concept asked in every DE interview that mentions dbt." },
          { task: "dbt docs generate", why: "Auto-generated documentation — shows you understand data cataloging." },
          { task: "Add dbt to a project on GitHub", why: "dbt on GitHub = instant credibility with analytics engineering companies." },
        ],
      },
      {
        name: "Apache Airflow",
        hours: "~20 hrs",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "Install Airflow locally with Docker", why: "docker-compose up is the standard local setup. This also teaches you Docker basics for free." },
          { task: "Write your first DAG", why: "Python file with tasks and dependencies — the most common interview question for Airflow." },
          { task: "Core operators", why: "PythonOperator, BashOperator, BranchPythonOperator — know when to use each." },
          { task: "Scheduling & retries", why: "schedule_interval, retries, retry_delay, catchup=False — operational knowledge that matters." },
          { task: "Connect Airflow to Snowflake/S3", why: "Connections and hooks — how Airflow talks to external systems." },
          { task: "Build a DAG that runs your Spark job", why: "Orchestrate → trigger Spark → write to warehouse. This IS the junior DE workflow." },
        ],
      },
      {
        name: "Snowflake OR BigQuery (Pick One)",
        hours: "~15 hrs",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "Free account setup", why: "Snowflake has a 30-day free trial. BigQuery has a free tier. Use one now." },
          { task: "Loading data — COPY INTO / bq load", why: "How to get data from files/S3 into the warehouse — the most basic DE task." },
          { task: "Warehouse/compute concepts", why: "Virtual warehouses (Snowflake) vs slots (BigQuery) — cost and performance tuning." },
          { task: "Stages and file formats", why: "Snowflake stages for loading Parquet/CSV — standard in Azure + Snowflake stacks." },
          { task: "Time Travel", why: "Querying historical data — Snowflake's killer feature, commonly asked about." },
        ],
      },
    ],
  },
  {
    id: "p3",
    phase: "Phase 3",
    title: "Cloud + Portfolio = Job-Ready",
    duration: "4–6 weeks",
    status: "upcoming",
    color: "#10B981",
    icon: "☁️",
    goal: "Pick Azure since you're already on that path. Build 1 complete end-to-end project. This project IS what gets you hired.",
    honest: "Most candidates learn tools but never build a real project. The ones who get hired have a GitHub with a working pipeline that a hiring manager can actually look at.",
    topics: [
      {
        name: "Azure — DE-Specific Services",
        hours: "~25 hrs",
        priority: "MUST",
        status: "in-progress",
        tasks: [
          { task: "Azure Data Lake Storage (ADLS Gen2)", why: "The S3 of Azure — where raw data lives. Every Azure DE job uses this." },
          { task: "Azure Data Factory (ADF)", why: "Microsoft's managed ETL service — drag-and-drop pipelines. Very common in Hyderabad IT companies." },
          { task: "Azure Databricks", why: "Managed Spark on Azure — you're already learning this via Raja's course." },
          { task: "Azure Key Vault", why: "Storing secrets and connection strings securely — asked in system design rounds." },
          { task: "Azure Free tier / Student account", why: "₹0 cost to practice. Use the free $200 credit or student account." },
        ],
      },
      {
        name: "Docker Basics",
        hours: "~8 hrs",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "What is Docker & why it matters", why: "Every modern pipeline runs in containers. You need to understand this." },
          { task: "docker run, build, compose basics", why: "You already used Docker for Airflow — now understand what you did." },
          { task: "Dockerfile for a Python pipeline", why: "Package your ETL script as a Docker image — shows production thinking." },
        ],
      },
      {
        name: "THE CAPSTONE PROJECT",
        hours: "~40 hrs",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "Project: End-to-End Azure Data Pipeline", why: "Real API → ADF/Python ingestion → ADLS → Databricks/PySpark transform → Delta Lake → Snowflake/BigQuery → dbt models → Airflow orchestration → Power BI dashboard. All on GitHub." },
          { task: "Pick a real public dataset/API", why: "IPL cricket data, Indian stock market, Swiggy menu API, IMDb — pick something you find interesting." },
          { task: "Write a detailed README with architecture diagram", why: "Hiring managers spend 60 seconds on your project. Make it obvious what you built." },
          { task: "Record a 5-minute walkthrough video", why: "Post on LinkedIn. This alone will get you DMs from recruiters." },
          { task: "Deploy Airflow DAG that runs the whole pipeline", why: "End-to-end automation = junior DE level proof of competence." },
        ],
      },
    ],
  },
  {
    id: "p4",
    phase: "Phase 4",
    title: "Job Hunt — Structured & Aggressive",
    duration: "4–8 weeks (parallel)",
    status: "upcoming",
    color: "#EF4444",
    icon: "🎯",
    goal: "Apply smart, not just on Naukri. Build visibility. Prep answers. Get referrals.",
    honest: "You told me you've been only applying on Naukri/LinkedIn passively. That will NOT work for a fresher with no degree from a tier-1 college. You need to be visible AND reachable.",
    topics: [
      {
        name: "Resume — ATS + Human Optimized",
        hours: "~5 hrs",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "One-page ATS resume", why: "Use a clean template (NOT fancy). Include: Skills, Projects, Education, any internship/freelance work." },
          { task: "Skills section with exact keywords", why: "Python, PySpark, Apache Spark, dbt, Airflow, Snowflake, Azure, Delta Lake, SQL, ETL — copy exact words from JDs." },
          { task: "Project section > Experience section", why: "You have no work experience — projects ARE your experience. Give them 40% of the resume." },
          { task: "Quantify everything possible", why: "'Processed 500K records daily' beats 'built a pipeline'. Even if it's a personal project." },
        ],
      },
      {
        name: "LinkedIn & Online Presence",
        hours: "~5 hrs setup + ongoing",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "LinkedIn headline — be specific", why: "'Aspiring Data Engineer | PySpark | Azure Databricks | dbt | Airflow' — not 'Looking for opportunities'." },
          { task: "Post 1 thing per week on LinkedIn", why: "What you learned, a problem you solved, a project update. Recruiters WILL find you." },
          { task: "Connect with 10 DEs in Hyderabad per week", why: "Referrals > cold applications. One referral = 10x better chance than applying blind." },
          { task: "GitHub pinned repos — your best 3 projects", why: "Put your GitHub link on resume. Make sure repos are clean and have READMEs." },
        ],
      },
      {
        name: "Interview Preparation",
        hours: "~30 hrs",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "SQL interview questions — 50 problems", why: "Window functions, joins, CTEs. Practice on StrataScratch and DataLemur daily." },
          { task: "Python DE questions", why: "Write a Python ETL script from scratch. Explain your code line by line. Interviewers do this." },
          { task: "Spark concepts — verbal explanation", why: "Explain DAG, shuffle, partitioning, broadcast join in simple words. Record yourself explaining." },
          { task: "System design — basic", why: "'Design a pipeline that ingests 1M records daily from an API into a warehouse' — practice this." },
          { task: "Your project walkthrough", why: "You MUST be able to explain every line of your capstone project confidently. Prepare a 10-min verbal walkthrough." },
          { task: "Gap narrative — prepare your answer", why: "'I graduated in 2023. Since then I have been...' — you need a confident, honest, forward-looking answer." },
        ],
      },
      {
        name: "Where & How to Apply",
        hours: "Ongoing",
        priority: "MUST",
        status: "new",
        tasks: [
          { task: "Target companies smartly", why: "In Hyderabad: Deloitte, EY, KPMG, Accenture, Infosys, Wipro (DE roles), TCS (iON/data teams), Merilytics, Tiger Analytics, Sigmoid, Latent View." },
          { task: "Search terms on Naukri/LinkedIn", why: "'Data Engineer Fresher Hyderabad', 'PySpark Developer', 'ETL Developer', 'Azure Data Engineer', 'Junior Data Engineer 0-2 years'." },
          { task: "Apply to 5 jobs per day minimum", why: "Volume matters. But customize the top 3 applications per day with a tailored cover note." },
          { task: "Ask for referrals directly", why: "Message people on LinkedIn: 'I've been building DE skills for X months and admire your work at [company]. Would you be open to a 10-min chat?' Most people say yes." },
          { task: "Naukri profile — 100% complete", why: "Naukri's algorithm ranks complete profiles higher. Fill every section." },
        ],
      },
    ],
  },
  {
    id: "p5",
    phase: "Phase 5",
    title: "After First Job — Level Up",
    duration: "6–12 months on the job",
    status: "future",
    color: "#8B5CF6",
    icon: "🚀",
    goal: "Learn on the job. Pick up Kafka, Terraform, Kubernetes once you have real pipelines to work with.",
    honest: "Don't try to learn Kafka and Kubernetes before getting hired. That's a trap. Learn them when a real problem at work requires them — you'll learn 10x faster.",
    topics: [
      {
        name: "Learn on the Job First",
        hours: "On the job",
        priority: "MUST",
        status: "future",
        tasks: [
          { task: "Apache Kafka", why: "Real-time streaming — learn when your company needs it, not before." },
          { task: "Kubernetes (K8s)", why: "Running pipelines in containers at scale — senior DE territory." },
          { task: "Terraform", why: "Infrastructure as Code — once you understand what infra exists, automate it." },
          { task: "Data quality tools — Great Expectations / Soda", why: "When your pipelines break production for the first time, you'll understand why this matters." },
          { task: "Apache Iceberg", why: "The emerging standard for data lake table formats — increasingly in job descriptions." },
          { task: "Scala (optional)", why: "Only needed if you join a company with native Spark jobs. Python first always." },
        ],
      },
    ],
  },
];

const priorityColor = (p) => {
  if (p === "MUST") return { bg: "#EF444420", border: "#EF444455", text: "#FCA5A5" };
  if (p === "GOOD TO KNOW") return { bg: "#10B98120", border: "#10B98155", text: "#6EE7B7" };
  return { bg: "#8B5CF620", border: "#8B5CF655", text: "#C4B5FD" };
};

const statusBadge = (s) => {
  if (s === "in-progress") return { bg: "#F59E0B20", border: "#F59E0B55", text: "#FCD34D", label: "IN PROGRESS" };
  if (s === "upgrade") return { bg: "#3B82F620", border: "#3B82F655", text: "#93C5FD", label: "UPGRADE" };
  if (s === "new") return { bg: "#10B98120", border: "#10B98155", text: "#6EE7B7", label: "NEW" };
  if (s === "future") return { bg: "#8B5CF620", border: "#8B5CF655", text: "#C4B5FD", label: "LATER" };
  return { bg: "#ffffff10", border: "#ffffff20", text: "#aaa", label: s };
};

const phaseStatusBadge = (s) => {
  if (s === "current") return { color: "#F59E0B", label: "▶ START HERE" };
  if (s === "next") return { color: "#3B82F6", label: "NEXT" };
  if (s === "upcoming") return { color: "#10B981", label: "UPCOMING" };
  return { color: "#8B5CF6", label: "FUTURE" };
};

export default function SharathRoadmap() {
  const [activePhase, setActivePhase] = useState("p1");
  const [expanded, setExpanded] = useState(null);

  const phase = phases.find(p => p.id === activePhase);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#08090F",
      color: "#E0E4F0",
      fontFamily: "system-ui, -apple-system, sans-serif",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0F1020 0%, #08090F 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "32px 36px 0",
      }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <div style={{
            display: "inline-block",
            padding: "4px 14px",
            background: "#F59E0B20",
            border: "1px solid #F59E0B44",
            borderRadius: 20,
            fontSize: 11,
            color: "#FCD34D",
            letterSpacing: 2,
            marginBottom: 12,
          }}>
            PERSONALIZED FOR YOU · ECE 2023 · HYDERABAD
          </div>
          <h1 style={{
            margin: "0 0 6px",
            fontSize: "clamp(22px, 3.5vw, 38px)",
            fontWeight: 800,
            letterSpacing: -1,
            color: "#F0F4FF",
          }}>
            Your Data Engineer Roadmap
          </h1>
          <p style={{ margin: "0 0 6px", color: "#5A6B8A", fontSize: 14 }}>
            Not a generic roadmap. Built around where you are right now.
          </p>
          <div style={{ display: "flex", gap: 20, margin: "12px 0 0", flexWrap: "wrap" }}>
            {[
              { label: "Goal", val: "Junior DE job in Hyderabad" },
              { label: "Target Timeline", val: "4–6 months to first interview" },
              { label: "Daily Commitment", val: "3–4 hrs/day" },
              { label: "Current Status", val: "Day 1 Spark ✓" },
            ].map(({ label, val }) => (
              <div key={label} style={{ fontSize: 12 }}>
                <span style={{ color: "#3B4A6B" }}>{label}: </span>
                <span style={{ color: "#93C5FD", fontWeight: 600 }}>{val}</span>
              </div>
            ))}
          </div>

          {/* Phase tabs */}
          <div style={{ display: "flex", gap: 4, marginTop: 20, overflowX: "auto", paddingBottom: 0 }}>
            {phases.map((ph) => {
              const badge = phaseStatusBadge(ph.status);
              return (
                <button key={ph.id} onClick={() => { setActivePhase(ph.id); setExpanded(null); }} style={{
                  padding: "12px 16px",
                  background: activePhase === ph.id ? `${ph.color}20` : "transparent",
                  border: "none",
                  borderBottom: activePhase === ph.id ? `2px solid ${ph.color}` : "2px solid transparent",
                  cursor: "pointer",
                  textAlign: "left",
                  flexShrink: 0,
                  borderRadius: "6px 6px 0 0",
                  transition: "all 0.15s",
                }}>
                  <div style={{ fontSize: 10, color: badge.color, letterSpacing: 1, marginBottom: 3, fontWeight: 700 }}>
                    {ph.icon} {badge.label}
                  </div>
                  <div style={{ color: activePhase === ph.id ? "#E0E4F0" : "#4A6FA5", fontSize: 12, fontWeight: 600 }}>
                    {ph.title.length > 28 ? ph.title.slice(0, 28) + "…" : ph.title}
                  </div>
                  <div style={{ color: "#2A3B5A", fontSize: 10, marginTop: 2 }}>{ph.duration}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: "24px 36px 60px" }}>

        {/* Phase banner */}
        <div style={{
          padding: "20px 24px",
          background: `${phase.color}10`,
          border: `1px solid ${phase.color}33`,
          borderRadius: 10,
          marginBottom: 20,
        }}>
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
            <span style={{ fontSize: 28 }}>{phase.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ color: phase.color, fontWeight: 800, fontSize: 17 }}>{phase.phase}: {phase.title}</div>
              <p style={{ margin: "6px 0 0", color: "#9AABC4", fontSize: 13, lineHeight: 1.7 }}>
                <strong style={{ color: "#E0E4F0" }}>Goal:</strong> {phase.goal}
              </p>
            </div>
          </div>
          {/* Honest truth box */}
          <div style={{
            marginTop: 14,
            padding: "10px 16px",
            background: "#FF6B2B10",
            border: "1px solid #FF6B2B33",
            borderRadius: 8,
            fontSize: 12,
            color: "#FBB07A",
            lineHeight: 1.7,
          }}>
            💬 <strong>Honest truth:</strong> {phase.honest}
          </div>
        </div>

        {/* Topics */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {phase.topics.map((topic, ti) => {
            const pc = priorityColor(topic.priority);
            const sb = statusBadge(topic.status);
            const isOpen = expanded === ti;
            return (
              <div key={ti} style={{
                background: "#0E1018",
                border: isOpen ? `1px solid ${phase.color}66` : "1px solid rgba(255,255,255,0.06)",
                borderRadius: 10,
                overflow: "hidden",
              }}>
                <div
                  onClick={() => setExpanded(isOpen ? null : ti)}
                  style={{
                    padding: "16px 20px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    background: isOpen ? `${phase.color}08` : "transparent",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                      <span style={{ color: "#E0E4F0", fontWeight: 700, fontSize: 15 }}>{topic.name}</span>
                      <span style={{
                        padding: "2px 8px", borderRadius: 20, fontSize: 10,
                        background: pc.bg, border: `1px solid ${pc.border}`, color: pc.text,
                        letterSpacing: 0.5,
                      }}>{topic.priority}</span>
                      <span style={{
                        padding: "2px 8px", borderRadius: 20, fontSize: 10,
                        background: sb.bg, border: `1px solid ${sb.border}`, color: sb.text,
                        letterSpacing: 0.5,
                      }}>{sb.label}</span>
                    </div>
                    <div style={{ color: "#3B4A6B", fontSize: 12 }}>
                      ⏱ {topic.hours} &nbsp;·&nbsp; {topic.tasks.length} specific tasks
                    </div>
                  </div>
                  <span style={{ color: phase.color, fontSize: 22, fontWeight: 300, flexShrink: 0 }}>
                    {isOpen ? "−" : "+"}
                  </span>
                </div>

                {isOpen && (
                  <div style={{ padding: "0 20px 20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {topic.tasks.map((t, i) => (
                        <div key={i} style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 2fr",
                          gap: 16,
                          padding: "12px 14px",
                          background: "rgba(255,255,255,0.02)",
                          border: "1px solid rgba(255,255,255,0.04)",
                          borderRadius: 8,
                        }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                            <span style={{ color: phase.color, fontSize: 10, marginTop: 4, flexShrink: 0 }}>▸</span>
                            <span style={{ color: "#C0CCDE", fontSize: 13, fontWeight: 600, lineHeight: 1.5 }}>{t.task}</span>
                          </div>
                          <div style={{ color: "#4A5A72", fontSize: 12, lineHeight: 1.6 }}>{t.why}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
