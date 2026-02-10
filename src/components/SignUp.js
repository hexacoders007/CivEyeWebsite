import React, { useEffect, useMemo, useRef, useState } from "react";
import "./SignUp.css";
import CityImage from "../assets/CityImage.png";

/* ====== Data ====== */
const INDIAN_STATES_UTS = [
  // 28 States
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
  "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal",
  // 8 UTs
  "Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu",
  "Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"
];

/* ====== Searchable, scrollable, 4-row dropdown ====== */
function SearchSelect({
  label,
  placeholder,
  options,
  value,
  onChange,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    function onDocClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function handleSelect(opt) {
    onChange(opt);
    setQuery("");
    setOpen(false);
  }

  return (
    <div className={`su-field ${className}`} ref={wrapRef}>
      {label && <label>{label}</label>}
      <div className="su-ss-wrap">
        <input
          className="su-ss-input"
          value={value}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setQuery(e.target.value);
            setOpen(true);
          }}
        />
        <span className="su-caret" aria-hidden />
        {open && (
          <div className="su-ss-dropdown">
            {filtered.length === 0 && (
              <div className="su-ss-empty">No matches</div>
            )}
            {filtered.map((opt) => (
              <div
                key={opt}
                className="su-ss-option"
                onMouseDown={() => handleSelect(opt)}
              >
                {opt}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SignUp() {
  const [cities, setCities] = useState([
    // Lightweight fallback; you can still provide a big list at /data/indian-cities.json
    "Mumbai","Delhi","Bengaluru","Hyderabad","Ahmedabad","Chennai","Kolkata","Pune",
    "Jaipur","Surat","Lucknow","Kanpur","Nagpur","Indore","Thane","Bhopal","Visakhapatnam",
    "Patna","Vadodara","Ghaziabad","Ludhiana","Agra","Nashik","Faridabad","Meerut"
  ]);

  const [city, setCity] = useState("");
  const [stateVal, setStateVal] = useState("");

  useEffect(() => {
    fetch("/data/indian-cities.json")
      .then(r => (r.ok ? r.json() : null))
      .then(json => {
        if (Array.isArray(json) && json.length) setCities(json);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="su-bg">
      <div className="su-card">
        {/* LEFT: Poster */}
<div className="su-left">
  <div className="su-left-inner">
    <div className="su-poster">
      {/* CivEye sits OVER the image now */}
      <div className="su-brand">CivEye</div>

      {/* Full-bleed image, no gaps */}
      <img src={CityImage} alt="City" />

      {/* Bottom caption + dots centered and OVER the dark overlay */}
      <div className="su-poster-bottom">
        <div className="su-caption">“Together for a Better City.”</div>
        <div className="su-dots">
          <span className="dot active" />
          <span className="dot" />
          <span className="dot" />
        </div>
      </div>
    </div>
  </div>
</div>
        {/* RIGHT: Form */}
        <div className="su-right">
          <div className="su-head">
            <h1>Create an account</h1>
            <p>
              Already have an account?{" "}
              <a href="#login" className="su-login-link">Log in</a>
            </p>
          </div>

          <form className="su-grid" onSubmit={(e)=>e.preventDefault()}>
            {/* Row 1 */}
            <div className="su-field">
              <label>First Name</label>
              <input type="text" placeholder="First Name" />
            </div>
            <div className="su-field">
              <label>Last Name</label>
              <input type="text" placeholder="Last Name" />
            </div>

            {/* Row 2 */}
            <div className="su-field">
              <label>Email Address</label>
              <input type="email" placeholder="Email" />
            </div>
            <div className="su-field">
              <label>Mobile Number</label>
              <input type="tel" placeholder="" />
            </div>

            {/* Row 3 */}
            <div className="su-field su-with-icon-right">
              <label>Address</label>
              <input type="text" placeholder="" />
              {/* RIGHT-aligned pin */}
              <span className="su-pin-right" aria-hidden />
            </div>
            <div className="su-field su-select">
              <label>Zone</label>
              <select defaultValue="">
                <option value="" disabled>Select Zone</option>
                <option>North</option>
                <option>South</option>
                <option>East</option>
                <option>West</option>
                <option>Central</option>
              </select>
              <span className="su-caret" aria-hidden />
            </div>

            {/* Row 4 : City / State (custom searchable selects) */}
            <SearchSelect
              label="City"
              placeholder="Select City"
              options={cities}
              value={city}
              onChange={setCity}
              className="su-ss"
            />
            <SearchSelect
              label="State"
              placeholder="Select State"
              options={INDIAN_STATES_UTS}
              value={stateVal}
              onChange={setStateVal}
              className="su-ss"
            />

            {/* Row 5 */}
            <div className="su-field su-select">
              <label>Role</label>
              <select defaultValue="">
                <option value="" disabled>Select Role</option>
                <option>Admin</option>
                <option>Superadmin</option>
              </select>
              <span className="su-caret" aria-hidden />
            </div>
            <div className="su-field">
              <label>Pin Code</label>
              <input type="text" inputMode="numeric" placeholder="" />
            </div>

            {/* Row 6 */}
            <div className="su-field">
              <label>Password</label>
              <input type="password" placeholder="" />
            </div>
            <div className="su-field">
              <label>Confirm Password</label>
              <input type="password" placeholder="" />
            </div>
          </form>

          {/* Centered button directly below the grid */}
          <div className="su-actions su-actions-center">
            <button type="button" className="su-btn">Sign Up</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;