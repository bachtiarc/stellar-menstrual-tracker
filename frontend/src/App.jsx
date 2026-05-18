// App.jsx

import { useState } from "react";
import "./App.css";

function App() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    start_date: "",
    end_date: "",
    mood: "",
    symptoms: "",
    notes: "",
  });

  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      start_date: "",
      end_date: "",
      mood: "",
      symptoms: "",
      notes: "",
    });
    setEditId(null);
  };

  const addRecord = () => {
    if (!form.start_date || !form.end_date) {
      alert("Tanggal mulai dan selesai wajib diisi.");
      return;
    }

    if (editId) {
      const updatedRecords = records.map((record) =>
        record.id === editId ? { ...form, id: editId } : record
      );
      setRecords(updatedRecords);
    } else {
      const newRecord = {
        id: Date.now(),
        ...form,
      };
      setRecords([...records, newRecord]);
    }

    resetForm();
  };

  const editRecord = (record) => {
    setForm({
      start_date: record.start_date,
      end_date: record.end_date,
      mood: record.mood,
      symptoms: record.symptoms,
      notes: record.notes,
    });
    setEditId(record.id);
  };

  const deleteRecord = (id) => {
    const filtered = records.filter((record) => record.id !== id);
    setRecords(filtered);
  };

  const getNextCycle = () => {
    if (records.length === 0) return "-";

    const latest = records[records.length - 1];
    const date = new Date(latest.start_date);
    date.setDate(date.getDate() + 28);

    return date.toISOString().split("T")[0];
  };

  return (
    <div className="container">
      <h1>🌸 StellarCycle</h1>
      <p className="subtitle">
        Simple menstrual cycle tracker built for Stellar Soroban submission.
      </p>

      <div className="prediction-card">
        <h2>Next Cycle Prediction</h2>
        <p>{getNextCycle()}</p>
      </div>

      <div className="form-card">
        <h2>{editId ? "Edit Cycle Record" : "Add Cycle Record"}</h2>

        <label>Start Date</label>
        <input
          type="date"
          name="start_date"
          value={form.start_date}
          onChange={handleChange}
        />

        <label>End Date</label>
        <input
          type="date"
          name="end_date"
          value={form.end_date}
          onChange={handleChange}
        />

        <label>Mood</label>
        <input
          type="text"
          name="mood"
          placeholder="Example: tired, happy, emotional"
          value={form.mood}
          onChange={handleChange}
        />

        <label>Symptoms</label>
        <input
          type="text"
          name="symptoms"
          placeholder="Example: cramps, headache, acne"
          value={form.symptoms}
          onChange={handleChange}
        />

        <label>Notes</label>
        <textarea
          name="notes"
          placeholder="Write your notes here..."
          value={form.notes}
          onChange={handleChange}
        />

        <button onClick={addRecord}>
          {editId ? "Update Record" : "Add Record"}
        </button>

        {editId && <button className="cancel" onClick={resetForm}>Cancel</button>}
      </div>

      <div className="records">
        <h2>Cycle History</h2>

        {records.length === 0 ? (
          <p>No records yet.</p>
        ) : (
          records.map((record) => (
            <div className="record-card" key={record.id}>
              <h3>
                {record.start_date} - {record.end_date}
              </h3>
              <p><b>Mood:</b> {record.mood}</p>
              <p><b>Symptoms:</b> {record.symptoms}</p>
              <p><b>Notes:</b> {record.notes}</p>

              <button onClick={() => editRecord(record)}>Edit</button>
              <button className="delete" onClick={() => deleteRecord(record.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;