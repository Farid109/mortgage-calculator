import "./App.css";

function App() {
  return (
    <div className="container">

      <h1>Mortgage Calculator</h1>

      <div className="progress-bar">
        <div className="progress"></div>
      </div>

      <div className="card">

        <h2>Property Details</h2>

        <label>Property Value (£)</label>
        <input
          type="number"
          placeholder="250000"
        />

        <label>Deposit (£)</label>
        <input
          type="number"
          placeholder="25000"
        />

        <label>Mortgage Type</label>

        <select>
          <option>Fixed Rate</option>
          <option>Variable Rate</option>
          <option>Tracker Mortgage</option>
        </select>

        <label>Interest Rate (%)</label>
        <input
          type="number"
          placeholder="4.5"
        />

        <button>
          Calculate Mortgage
        </button>

      </div>

      <div className="results">

        <h2>Estimated Results</h2>

        <div className="result-box">
          Monthly Payment: £1,251
        </div>

        <div className="result-box">
          Total Interest: £150,300
        </div>

        <div className="result-box">
          Total Cost: £375,300
        </div>

      </div>

    </div>
  );
}

export default App;