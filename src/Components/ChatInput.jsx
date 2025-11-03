import { useState } from "react";

const ChatInput = ({ onSubmit }) => {
  const [form, setForm] = useState({
    age: "",
    bp: "",
    sugar: "",
    sleep: "",
    activity: "",
    diet: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    
    if (name === "age" || name === "sleep" || name === "sugar") {
      if (value < 0) return; 
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="container my-4">
      <h3>Enter Your Health Details</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group my-2">
          <label>Age (years):</label>
          <input
            type="number"
            name="age"
            className="form-control"
            min="1"
            max="120"
            placeholder="Enter your age"
            onChange={handleChange}
            value={form.age}
            required
          />
        </div>

        <div className="form-group my-2">
          <label>Blood Pressure:</label>
          <input
            type="text"
            name="bp"
            className="form-control"
            placeholder="e.g., 120/80"
            onChange={handleChange}
            value={form.bp}
          />
        </div>

        <div className="form-group my-2">
          <label>Blood Sugar Level (mg/dL):</label>
          <input
            type="number"
            name="sugar"
            className="form-control"
            min="50"
            max="300"
            onChange={handleChange}
            value={form.sugar}
          />
        </div>

        <div className="form-group my-2">
          <label>Sleep Hours:</label>
          <input
            type="number"
            name="sleep"
            className="form-control"
            min="3"
            max="12"
            onChange={handleChange}
            value={form.sleep}
          />
        </div>

        <div className="form-group my-2">
          <label>Physical Activity:</label>
          <input
            type="text"
            name="activity"
            className="form-control"
            placeholder="e.g., light walking, yoga"
            onChange={handleChange}
            value={form.activity}
          />
        </div>

        <div className="form-group my-2">
          <label>Diet Type:</label>
          <input
            type="text"
            name="diet"
            className="form-control"
            placeholder="e.g., vegetarian, mixed"
            onChange={handleChange}
            value={form.diet}
          />
        </div>

        <button type="submit" className="btn btn-primary mt-3">
          Generate Routine
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
