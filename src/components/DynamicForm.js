import React, { useState } from "react";
import "./DynamicForm.css";

function DynamicForm() {
  const [fields, setFields] = useState([""]);

  // Handle input change
  const handleChange = (index, value) => {
    const updated = [...fields];
    updated[index] = value;
    setFields(updated);
  };

  // Add input field
  const addField = () => {
    setFields([...fields, ""]);
  };

  // Remove input field
  const removeField = (index) => {
    const updated = [...fields];
    updated.splice(index, 1);
    setFields(updated);
  };

  return (
    <div className="form-wrapper">
      {fields.map((field, index) => (
        <div key={index} className="input-group">
          <input
            type="text"
            placeholder={`Field ${index + 1}`}
            value={field}
            onChange={(e) => handleChange(index, e.target.value)}
          />
          <button
            className="remove-btn"
            onClick={() => removeField(index)}
            disabled={fields.length === 1}
          >
            ✖
          </button>
        </div>
      ))}

      <div className="btn-group">
        <button className="add-btn" onClick={addField}>
          ➕ Add Field
        </button>
      </div>

      <div className="output">
        <h3>Form Values:</h3>
        <ul>
          {fields.map((val, i) => (
            <li key={i}>{val || "Empty"}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DynamicForm;
