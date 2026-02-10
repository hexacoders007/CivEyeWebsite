import React, { useMemo, useState } from "react";
import "./Analytics.css";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";
import tnmap from "../assets/tn-heatmap.png";


/* ===== One dropdown controls EVERYTHING ===== */
const PERIODS = ["1 Month", "3 Months", "6 Months", "1 Year"];
const TOTAL_RATINGS = 1369;
const COL = { blue:"#1D79FA", teal:"#53D1C1", sky:"#7BB6FF", aqua:"#4DB0E1" };
const donutColors = [COL.teal, "#79C3F6", "#4DB0E1"];



const feedbackByPeriod = {
  "1 Month":  { positive:58, neutral:28, negative:14 },
  "3 Months": { positive:60, neutral:27, negative:13 },
  "6 Months": { positive:62, neutral:26, negative:12 },
  "1 Year":   { positive:65, neutral:23, negative:12 },
};

/* Speedometer (hours) by period */
const responseHrsByPeriod = {
  "1 Month": 4.0,
  "3 Months": 3.2,
  "6 Months": 2.3,
  "1 Year": 1.8,
};

/* Trends data by period (4 series exactly as you asked) */
const trendsByPeriod = {
  "1 Month": [
    { m:"W1", contaminated:40, pipeLeak:25, dirtyTanks:20, brokenPipe:15 },
    { m:"W2", contaminated:52, pipeLeak:30, dirtyTanks:24, brokenPipe:18 },
    { m:"W3", contaminated:58, pipeLeak:36, dirtyTanks:28, brokenPipe:21 },
    { m:"W4", contaminated:63, pipeLeak:40, dirtyTanks:32, brokenPipe:24 },
  ],
  "3 Months": [
    { m:"Aug", contaminated:70, pipeLeak:42, dirtyTanks:34, brokenPipe:26 },
    { m:"Sep", contaminated:92, pipeLeak:56, dirtyTanks:42, brokenPipe:33 },
    { m:"Oct", contaminated:110, pipeLeak:70, dirtyTanks:50, brokenPipe:40 },
  ],
  "6 Months": [
    { m:"May", contaminated:72, pipeLeak:45, dirtyTanks:36, brokenPipe:28 },
    { m:"Jun", contaminated:94, pipeLeak:58, dirtyTanks:44, brokenPipe:34 },
    { m:"Jul", contaminated:120, pipeLeak:70, dirtyTanks:55, brokenPipe:42 },
    { m:"Aug", contaminated:145, pipeLeak:84, dirtyTanks:66, brokenPipe:50 },
    { m:"Sep", contaminated:160, pipeLeak:96, dirtyTanks:74, brokenPipe:58 },
    { m:"Oct", contaminated:178, pipeLeak:115, dirtyTanks:88, brokenPipe:66 },
  ],
  "1 Year": [
    { m:"Q1", contaminated:60, pipeLeak:36, dirtyTanks:28, brokenPipe:22 },
    { m:"Q2", contaminated:90, pipeLeak:60, dirtyTanks:48, brokenPipe:38 },
    { m:"Q3", contaminated:130, pipeLeak:86, dirtyTanks:68, brokenPipe:52 },
    { m:"Q4", contaminated:165, pipeLeak:110, dirtyTanks:86, brokenPipe:68 },
  ],
};



export default function App(){
  const [period, setPeriod] = useState("6 Months");

  /* derive donut from selected period (this is the key link you didn't see before) */
  const donutData = useMemo(()=>{
    const f = feedbackByPeriod[period];
    return [
      { name:"Positive", value:f.positive },
      { name:"Neutral",  value:f.neutral  },
      { name:"Negative", value:f.negative },
    ];
  }, [period]);

  const lineData = trendsByPeriod[period];
  const hours = responseHrsByPeriod[period];

  return (
    <div className="wrap">
      <div className="grid">

        {/* LEFT: Hotspot */}
        <section className="card left-card">
          <div className="card-head">
            <h3>Hotspot Analysis</h3><span className="hotspot-dot"/>
          </div>
          <div className="map-wrap">
            <img src={tnmap} alt="Hotspot"/>
          </div>
          <div className="legend-row">
            <span><span className="l-dot l-high"></span> High — 11 zones</span>
            <span><span className="l-dot l-med"></span> Med — 18 zones</span>
            <span><span className="l-dot l-low"></span> Low — 16 zones</span>
          </div>
        </section>

        {/* RIGHT TOP: (equal height) */}
        <div className="right-top">
          {/* Donut */}
          <section className="card donut-card">
            <h3 className="donut-title">User Feedback Analysis</h3>

            <div className="donut-body">
              <div className="donut-box">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      dataKey="value"
                      innerRadius={70}
                      outerRadius={90}
                      paddingAngle={3}
                      startAngle={90}
                      endAngle={-270}
                    >
                      {donutData.map((_, i) => (
                        <Cell key={i} fill={donutColors[i]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>

                <div className="donut-center">
                  <div className="big">1369</div>
                  <div className="small">Ratings</div>
                </div>
              </div>

              <ul className="donut-legend-v">
                <li><span className="legend-chip" style={{ background: donutColors[0] }}></span> Positive</li>
                <li><span className="legend-chip" style={{ background: donutColors[1] }}></span> Neutral</li>
                <li><span className="legend-chip" style={{ background: donutColors[2] }}></span> Negative</li>
              </ul>
            </div>
          </section>


          {/* Button + Speedometer (no dropdown here) */}
          <div className="report-col">
            <button className="report-btn">Generate Annual Report</button>
            <section className="card speedo-card">
              <Speedometer hours={hours}/>
            </section>
          </div>
        </div>

        {/* TRENDS with the ONLY dropdown that drives everything */}
        <section className="card trends-card">
          <div className="trends-head">
            <h3>Trends Of Issues</h3>
            <select className="select" value={period} onChange={(e)=>setPeriod(e.target.value)}>
              {["1 Month","3 Months","6 Months","1 Year"].map(p => <option key={p}>{p}</option>)}
            </select>
          </div>

          <div className="trends-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ left:10, right:20, top:10, bottom:10 }}>
                <CartesianGrid stroke="#EEF2F7" vertical={false}/>
                <XAxis dataKey="m" tick={{ fill:"#7A8597", fontSize:12 }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fill:"#7A8597", fontSize:12 }} axisLine={false} tickLine={false}/>
                <Tooltip cursor={{ stroke:"#E6ECF4" }}/>
                <Line type="monotone" dataKey="contaminated" name="Contaminated Water" stroke={COL.blue} strokeWidth={3} dot={false}/>
                <Line type="monotone" dataKey="pipeLeak"     name="Pipe Leakage"        stroke={COL.teal} strokeWidth={3} dot={false}/>
                <Line type="monotone" dataKey="dirtyTanks"    name="Dirty Tanks"         stroke={COL.sky}  strokeWidth={3} dot={false}/>
                <Line type="monotone" dataKey="brokenPipe"    name="Broken Water Pipe"   stroke={COL.aqua} strokeWidth={3} dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

      </div>
    </div>
  );
}

/* ===== Speedometer with animated needle (no dropdown) ===== */
function Speedometer({ hours }) {
  const h = Math.max(0, Math.min(10, hours));   // 0..10
  const angle = -90 + (h * 18);                  // -90..+90

  // Move the arc a bit higher so we have room for text below it
  const cx = 80, cy = 80, r = 60;

  return (
    <svg width="100%" height="180" viewBox="0 0 160 160">
      {/* arc track */}
      <path
        d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none" stroke="#E6ECF4" strokeWidth="12"
      />
      {/* needle */}
      <g style={{ transform:`rotate(${angle}deg)`, transformOrigin:`${cx}px ${cy}px` }}>
        <line x1={cx} y1={cy} x2={cx} y2={cy - r + 8} stroke="#1D79FA" strokeWidth="6" strokeLinecap="round"/>
        <circle cx={cx} cy={cy} r="6" fill="#1D79FA"/>
      </g>

      {/* ↓ Value and caption placed under the dial */}
      <text x={cx} y={cy + 28} textAnchor="middle" className="speedo-value">
        {hours.toFixed(1)} Hrs
      </text>
      <text x={cx} y={cy + 46} textAnchor="middle" className="speedo-caption">
        Avg Dept. Response Time
      </text>
    </svg>
  );
}