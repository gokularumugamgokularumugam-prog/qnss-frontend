import { useEffect, useState } from "react";
import api from "../../services/api";
import "./Params.css";

const ParamsManager = () => {
  const [frequencies, setFrequencies] = useState([]);
  const [services, setServices] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [talents, setTalents] = useState([]);

  /* -------- FORM STATES -------- */
  const [frequency, setFrequency] = useState({ frequency_type: "", code: "" });
  const [service, setService] = useState({ service_type: "", code: "" });
  const [shift, setShift] = useState({ name: "", startTime: "", endTime: "" });
  const [talent, setTalent] = useState({ name: "" });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [f, s, sh, t] = await Promise.all([
        api.get("/frequency"),
        api.get("/service"),
        api.get("/shift"),
        api.get("/talent"),
      ]);

      setFrequencies(f.data.frequencies || []);
      setServices(s.data.services || []);
      setShifts(sh.data.shifts || []);
      setTalents(t.data.talents || []);
    } catch (error) {
      alert("Failed to load parameters");
    }
  };

  /* -------- CREATE -------- */

  const createFrequency = async () => {
    if (!frequency.frequency_type || !frequency.code) return alert("Fill all fields");
    await api.post("/frequency", frequency);
    setFrequency({ frequency_type: "", code: "" });
    fetchAll();
  };

  const createService = async () => {
    if (!service.service_type || !service.code) return alert("Fill all fields");
    await api.post("/service", service);
    setService({ service_type: "", code: "" });
    fetchAll();
  };

  const createShift = async () => {
    if (!shift.name || !shift.startTime || !shift.endTime)
      return alert("Fill all fields");
    await api.post("/shift", shift);
    setShift({ name: "", startTime: "", endTime: "" });
    fetchAll();
  };

  const createTalent = async () => {
    if (!talent.name) return alert("Enter talent name");
    await api.post("/talent", talent);
    setTalent({ name: "" });
    fetchAll();
  };

  /* -------- DELETE -------- */

  const deleteItem = async (type, id) => {
    if (!window.confirm("Delete this item?")) return;
    await api.delete(`/${type}/${id}`);
    fetchAll();
  };

  return (
    <div className="container">
      <h1 className="page-title">Master Params Management</h1>

      <div className="grid-2">
        {/* FREQUENCY */}
        <div className="card">
          <h3>Frequency</h3>
          <input
            placeholder="Frequency Type"
            value={frequency.frequency_type}
            onChange={(e) =>
              setFrequency({ ...frequency, frequency_type: e.target.value })
            }
          />
          <input
            placeholder="Code"
            value={frequency.code}
            onChange={(e) =>
              setFrequency({ ...frequency, code: e.target.value })
            }
          />
          <button className="btn" onClick={createFrequency}>
            Add Frequency
          </button>

          <List
            items={frequencies}
            label="frequency_type"
            onDelete={(id) => deleteItem("frequency", id)}
          />
        </div>

        {/* SERVICE */}
        <div className="card">
          <h3>Service</h3>
          <input
            placeholder="Service Type"
            value={service.service_type}
            onChange={(e) =>
              setService({ ...service, service_type: e.target.value })
            }
          />
          <input
            placeholder="Code"
            value={service.code}
            onChange={(e) =>
              setService({ ...service, code: e.target.value })
            }
          />
          <button className="btn" onClick={createService}>
            Add Service
          </button>

          <List
            items={services}
            label="service_type"
            onDelete={(id) => deleteItem("service", id)}
          />
        </div>

        {/* SHIFT */}
        <div className="card">
          <h3>Shift</h3>
          <input
            placeholder="Shift Name"
            value={shift.name}
            onChange={(e) => setShift({ ...shift, name: e.target.value })}
          />
          <input
            placeholder="Start Time"
            value={shift.startTime}
            onChange={(e) => setShift({ ...shift, startTime: e.target.value })}
          />
          <input
            placeholder="End Time"
            value={shift.endTime}
            onChange={(e) => setShift({ ...shift, endTime: e.target.value })}
          />
          <button className="btn" onClick={createShift}>
            Add Shift
          </button>

          <List
            items={shifts}
            label="name"
            onDelete={(id) => deleteItem("shift", id)}
          />
        </div>

        {/* TALENT */}
        <div className="card">
          <h3>Talent</h3>
          <input
            placeholder="Talent Name"
            value={talent.name}
            onChange={(e) => setTalent({ name: e.target.value })}
          />
          <button className="btn" onClick={createTalent}>
            Add Talent
          </button>

          <List
            items={talents}
            label="name"
            onDelete={(id) => deleteItem("talent", id)}
          />
        </div>
      </div>
    </div>
  );
};

export default ParamsManager;

/* -------- REUSABLE LIST -------- */

const List = ({ items, label, onDelete }) => (
  <ul className="list">
    {items.map((item) => (
      <li key={item._id}>
        <span>{item[label]}</span>
        <button className="delete" onClick={() => onDelete(item._id)}>
          ✖
        </button>
      </li>
    ))}
  </ul>
);
