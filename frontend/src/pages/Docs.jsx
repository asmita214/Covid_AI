import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Docs() {
  return (
    <div className="flex bg-background">

      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-6 space-y-8">

          {/* TITLE */}
          <div>
            <h1 className="text-3xl font-bold">📘 EpiMind AI Documentation</h1>
            <p className="text-gray-500">
              Complete breakdown of model pipeline, data flow, and prediction system
            </p>
          </div>

          {/* FLOW DIAGRAM */}
          <div className="bg-white p-6 rounded-2xl shadow-soft">
            <h2 className="font-semibold mb-4">🔄 System Flow</h2>

            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">

              <div className="px-4 py-2 bg-blue-100 rounded-xl">Raw Data</div>
              <span>→</span>

              <div className="px-4 py-2 bg-green-100 rounded-xl">Preprocessing</div>
              <span>→</span>

              <div className="px-4 py-2 bg-yellow-100 rounded-xl">Feature Engineering</div>
              <span>→</span>

              <div className="px-4 py-2 bg-purple-100 rounded-xl">Model Training (XGBoost)</div>
              <span>→</span>

              <div className="px-4 py-2 bg-pink-100 rounded-xl">Prediction Engine</div>
              <span>→</span>

              <div className="px-4 py-2 bg-gray-200 rounded-xl">Frontend Visualization</div>

            </div>
          </div>

          {/* DATA PIPELINE */}
          <div className="bg-white p-6 rounded-2xl shadow-soft">
            <h2 className="font-semibold mb-3">📊 Data Pipeline</h2>

            <ul className="list-disc ml-6 text-gray-600 space-y-2">
              <li>COVID case data (daily cases)</li>
              <li>Vaccination statistics (people vaccinated, fully vaccinated)</li>
              <li>Mobility data (workplace, residential, retail movement)</li>
              <li>All datasets merged using date alignment</li>
              <li>Missing values handled using forward/backward filling</li>
            </ul>
          </div>

          {/* FEATURE ENGINEERING */}
          <div className="bg-white p-6 rounded-2xl shadow-soft">
            <h2 className="font-semibold mb-3">⚙ Feature Engineering</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">

              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-medium">Lag Features</h3>
                <p>Previous day cases (lag1, lag7) to capture temporal dependency</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-medium">Rolling Mean</h3>
                <p>7-day average to smooth fluctuations</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-medium">Mobility Signals</h3>
                <p>Human movement trends affecting virus spread</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-medium">Vaccination Impact</h3>
                <p>Population immunity influence on spread reduction</p>
              </div>

            </div>
          </div>

          {/* MODEL */}
          <div className="bg-white p-6 rounded-2xl shadow-soft">
            <h2 className="font-semibold mb-3">🧠 Model Architecture</h2>

            <p className="text-gray-600 mb-3">
              We use <strong>XGBoost Regressor</strong>, a gradient boosting model that
              learns complex patterns in time-series and tabular data.
            </p>

            <ul className="list-disc ml-6 text-gray-600 space-y-2">
              <li>Handles non-linear relationships</li>
              <li>Works well with structured + engineered features</li>
              <li>Automatically learns feature importance</li>
              <li>Robust to noise and missing patterns</li>
            </ul>
          </div>

          {/* PREDICTION */}
          <div className="bg-white p-6 rounded-2xl shadow-soft">
            <h2 className="font-semibold mb-3">🔮 Prediction Logic</h2>

            <ul className="list-disc ml-6 text-gray-600 space-y-2">
              <li>Last known data point is taken</li>
              <li>Features are generated dynamically</li>
              <li>Model predicts next day cases</li>
              <li>Prediction is appended and reused for next step</li>
              <li>This repeats for 7 future days</li>
            </ul>
          </div>

          {/* FEATURE IMPORTANCE */}
          <div className="bg-white p-6 rounded-2xl shadow-soft">
            <h2 className="font-semibold mb-3">📈 Model Insights</h2>

            <p className="text-gray-600">
              Feature importance analysis shows that:
            </p>

            <ul className="list-disc ml-6 text-gray-600 mt-2 space-y-2">
              <li>Rolling average (trend) has highest impact</li>
              <li>Lag features capture short-term patterns</li>
              <li>Mobility affects spikes in cases</li>
              <li>Vaccination reduces long-term growth</li>
            </ul>
          </div>

          {/* WHY THIS PROJECT */}
          <div className="bg-white p-6 rounded-2xl shadow-soft">
            <h2 className="font-semibold mb-3">🚀 Why This Project Stands Out</h2>

            <ul className="list-disc ml-6 text-gray-600 space-y-2">
              <li>Combines multiple real-world signals (cases + mobility + vaccination)</li>
              <li>Uses ML instead of basic statistical forecasting</li>
              <li>Interactive dashboard + explainable insights</li>
              <li>Scalable for real-world epidemic monitoring</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}