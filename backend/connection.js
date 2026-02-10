// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();
// app.use(express.json());
// app.use(cors());

// // ✅ MongoDB connection string (replace DB name if needed, default might be "civeye")
// const mongoURI =
//   "mongodb+srv://civeye_admin:Civeye2025@cluster0.zbwu8nj.mongodb.net/civeye?retryWrites=true&w=majority&appName=Cluster0";

// // ✅ Connect to MongoDB
// mongoose
//   .connect(mongoURI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB Connected to civeye database"))
//   .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// // ✅ Report Schema matching your document
// const reportSchema = new mongoose.Schema(
//   {
//     userMobile: String,
//     imageUrl: String,
//     location: {
//       type: {
//         type: String,
//         enum: ["Point"],
//         default: "Point",
//       },
//       coordinates: {
//         type: [Number], // [longitude, latitude]
//       },
//       address: String,
//     },
//     category: String,
//     description: String,
//     priority: Number,
//     status: {
//       type: String,
//       enum: ["pending", "in-progress", "resolved", "urgent", "unassigned"],
//       default: "pending",
//     },
//     statusColor: String,
//     createdAt: { type: Date, default: Date.now },
//     pin: String,
//   },
//   { collection: "reports" } // ✅ force Mongoose to use the "reports" collection
// );

// const Report = mongoose.model("Report", reportSchema);

// // ✅ Get ALL reports
// app.get("/getReports", async (req, res) => {
//   try {
//     const reports = await Report.find();
//     res.json(reports);
//   } catch (err) {
//     console.error("❌ Error fetching reports:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ✅ Get only resolved reports
// app.get("/getResolvedReports", async (req, res) => {
//   try {
//     const resolvedReports = await Report.find({ status: "resolved" }).sort({ createdAt: -1 });
//     res.json(resolvedReports);
//   } catch (err) {
//     console.error("❌ Error fetching resolved reports:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ✅ Similar APIs for each status
// app.get("/getPendingReports", async (req, res) => {
//   const pending = await Report.find({ status: "pending" });
//   res.json(pending);
// });

// app.get("/getInProgressReports", async (req, res) => {
//   const inProgress = await Report.find({ status: "in-progress" });
//   res.json(inProgress);
// });

// app.get("/getUrgentReports", async (req, res) => {
//   try {
//     const urgentReports = await Report.find({
//       priority: { $gte: 3 },
//       status: { $regex: /^pending$/i }   // case-insensitive match
//     });
//     res.json(urgentReports);
//   } catch (err) {
//     console.error("❌ Error fetching urgent reports:", err);
//     res.status(500).json({ error: "Server error fetching urgent reports" });
//   }
// });


// app.get("/getPendingReports", async (req, res) => {
//   const unassigned = await Report.find({ status: "pending" });
//   res.json(unassigned);
// });

// // ✅ Test route
// app.get("/test", (req, res) => {
//   res.send("✅ Test route working");
// });

// // ✅ Root route
// app.get("/", (req, res) => res.send("Backend is running 🚀"));

// // ✅ Start Server
// const PORT = 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ MongoDB connection string (same as yours)
const mongoURI =
  "mongodb+srv://civeye_admin:Civeye2025@cluster0.zbwu8nj.mongodb.net/civeye?retryWrites=true&w=majority&appName=Cluster0";

// ✅ Connect to MongoDB
mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected to civeye database"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ✅ Report Schema
const reportSchema = new mongoose.Schema(
  {
    userMobile: String,
    imageUrl: String,
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: [Number], // [lng, lat]
      address: String,
    },
    category: String,
    description: String,
    priority: Number,
    status: {
      type: String,
      enum: ["pending", "in-progress", "resolved", "urgent", "unassigned"],
      default: "pending",
    },
    statusColor: String,
    createdAt: { type: Date, default: Date.now },
    pin: String,
  },
  { collection: "reports" }
);

const Report = mongoose.model("Report", reportSchema);

/* -----------------------------
   READ: collections by status
------------------------------ */
app.get("/getReports", async (_req, res) => {
  try {
    const reports = await Report.find();
    res.json(reports);
  } catch (err) {
    console.error("❌ Error fetching reports:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/getResolvedReports", async (_req, res) => {
  try {
    const resolved = await Report.find({ status: "resolved" }).sort({ createdAt: -1 });
    res.json(resolved);
  } catch (err) {
    console.error("❌ Error fetching resolved reports:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/getPendingReports", async (_req, res) => {
  try {
    const pending = await Report.find({ status: "pending" });
    res.json(pending);
  } catch (err) {
    console.error("❌ Error fetching pending reports:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/getInProgressReports", async (_req, res) => {
  try {
    const inProgress = await Report.find({ status: "in-progress" });
    res.json(inProgress);
  } catch (err) {
    console.error("❌ Error fetching in-progress reports:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* -----------------------------
   ✅ Urgent: explicit 'urgent' OR high-priority (>=3) and active
------------------------------ */
app.get("/getUrgentReports", async (_req, res) => {
  try {
    const urgent = await Report.find({
      $or: [
        { status: "urgent" },
        {
          status: { $in: ["pending", "in-progress"] },
          priority: { $gte: 3 },
        },
      ],
    }).sort({ createdAt: -1 });

    res.json(urgent);
  } catch (err) {
    console.error("❌ Error fetching urgent reports:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/getUnassignedReports", async (_req, res) => {
  try {
    const unassigned = await Report.find({ status: "unassigned" });
    res.json(unassigned);
  } catch (err) {
    console.error("❌ Error fetching unassigned reports:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* -----------------------------
   UPDATE: change status by id
   PATCH /reports/:id/status
   body: { status: "resolved" | "in-progress" | "pending" | ... }
------------------------------ */
app.patch("/reports/:id/status", async (req, res) => {
  try {
    const { status } = req.body || {};
    const normalized = (status || "").toLowerCase();
    const allowed = ["pending", "in-progress", "resolved", "urgent", "unassigned"];
    if (!allowed.includes(normalized)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    // map status -> statusColor
    const colorMap = {
      "resolved": "#008000",     // green
      "in-progress": "#FFC107",  // yellow
      "pending": "#6c757d",      // gray
      "urgent": "#dc3545",       // red
      "unassigned": "#6c757d",   // gray
    };

    const updated = await Report.findByIdAndUpdate(
      req.params.id,
      { status: normalized, statusColor: colorMap[normalized] },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Report not found" });

    res.json(updated);
  } catch (err) {
    console.error("❌ Error updating status:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* -----------------------------
   COUNTS: for top summary cards
   GET /stats/counts
------------------------------ */
app.get("/stats/counts", async (_req, res) => {
  try {
    const agg = await Report.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    // normalize to include 0s
    const base = { pending: 0, "in-progress": 0, resolved: 0, urgent: 0, unassigned: 0 };
    for (const row of agg) base[row._id] = row.count;

    base.total = Object.values(base).reduce((a, b) => a + b, 0);
    res.json(base);
  } catch (err) {
    console.error("❌ Error fetching counts:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ----------------------------- */
app.get("/test", (_req, res) => res.send("✅ Test route working"));
app.get("/", (_req, res) => res.send("Backend is running 🚀"));
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
