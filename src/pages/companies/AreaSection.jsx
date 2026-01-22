import { useEffect, useState } from "react";
import api from "../../services/api";

const AreaSection = ({ areas = [], setAreas }) => {
  const [params, setParams] = useState({
    employees: [],
    frequencies: [],
    services: [],
    shifts: [],
    talents: [],
  });

  useEffect(() => {
    loadParams();
  }, []);

  const loadParams = async () => {
    try {
      const [e, f, s, sh, t] = await Promise.all([
        api.get("/employee"),
        api.get("/frequency"),
        api.get("/service"),
        api.get("/shift"),
        api.get("/talent"),
      ]);

      setParams({
        employees: e.data.employees || e.data.data || [],
        frequencies: f.data.frequencies || f.data.data || [],
        services: s.data.services || s.data.data || [],
        shifts: sh.data.shifts || sh.data.data || [],
        talents: t.data.talents || t.data.data || [],
      });
    } catch (err) {
      console.error("Failed to load params", err);
    }
  };

  const addArea = () => {
    setAreas([...areas, { name: "", objects: [] }]);
  };

  const addObject = (index) => {
    const updated = [...areas];
    updated[index].objects.push({
      objectName: "",
      employee: "",
      frequency: "",
      serviceType: "",
      shiftName: "",
      specialTalent: "",
    });
    setAreas(updated);
  };

  const updateObject = (a, o, field, value) => {
    const updated = [...areas];
    updated[a].objects[o][field] = value;
    setAreas(updated);
  };

  const removeArea = (index) => {
    setAreas(areas.filter((_, i) => i !== index));
  };

  const removeObject = (aIndex, oIndex) => {
    const updated = [...areas];
    updated[aIndex].objects = updated[aIndex].objects.filter((_, i) => i !== oIndex);
    setAreas(updated);
  };

  return (
    <div className="service-configuration">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 className="form-section-title" style={{ border: 'none', margin: 0 }}>Service Configuration</h3>
        <button type="button" className="btn-secondary" onClick={addArea} style={{ padding: '8px 16px' }}>
          + Add Area
        </button>
      </div>

      {areas.map((area, aIndex) => (
        <div key={aIndex} className="area-box">
          <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Area Name</label>
              <input
                className="form-control"
                placeholder="e.g. Ground Floor, Office Wing"
                required
                value={area.name}
                onChange={(e) => {
                  const updated = [...areas];
                  updated[aIndex].name = e.target.value;
                  setAreas(updated);
                }}
              />
            </div>
            <button type="button" className="btn-secondary" style={{ color: '#ef4444', marginTop: '24px' }} onClick={() => removeArea(aIndex)}>
              Remove Area
            </button>
          </div>

          <div className="objects-list">
            {area.objects.map((obj, oIndex) => (
              <div key={oIndex} className="object-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <h4 style={{ margin: 0, fontSize: '15px', color: '#475569' }}>Object #{oIndex + 1}</h4>
                  <button type="button" style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '13px' }} onClick={() => removeObject(aIndex, oIndex)}>
                    Delete Object
                  </button>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Object Name</label>
                    <input
                      className="form-control"
                      placeholder="e.g. Toilet, Corridor"
                      required
                      value={obj.objectName}
                      onChange={(e) => updateObject(aIndex, oIndex, "objectName", e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Assigned Employee</label>
                    <select
                      className="form-control"
                      required
                      value={obj.employee?._id || obj.employee}
                      onChange={(e) => updateObject(aIndex, oIndex, "employee", e.target.value)}
                    >
                      <option value="">Select Employee</option>
                      {params.employees.map((e) => (
                        <option key={e._id} value={e._id}>{e.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Frequency</label>
                    <select
                      className="form-control"
                      required
                      value={obj.frequency?._id || obj.frequency}
                      onChange={(e) => updateObject(aIndex, oIndex, "frequency", e.target.value)}
                    >
                      <option value="">Select Frequency</option>
                      {params.frequencies.map((f) => (
                        <option key={f._id} value={f._id}>{f.frequency_type}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Service Type</label>
                    <select
                      className="form-control"
                      required
                      value={obj.serviceType?._id || obj.serviceType}
                      onChange={(e) => updateObject(aIndex, oIndex, "serviceType", e.target.value)}
                    >
                      <option value="">Select Service</option>
                      {params.services.map((s) => (
                        <option key={s._id} value={s._id}>{s.service_type}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Shift</label>
                    <select
                      className="form-control"
                      required
                      value={obj.shiftName?._id || obj.shiftName}
                      onChange={(e) => updateObject(aIndex, oIndex, "shiftName", e.target.value)}
                    >
                      <option value="">Select Shift</option>
                      {params.shifts.map((s) => (
                        <option key={s._id} value={s._id}>{s.name} ({s.startTime}-{s.endTime})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Required Talent</label>
                    <select
                      className="form-control"
                      required
                      value={obj.specialTalent?._id || obj.specialTalent}
                      onChange={(e) => updateObject(aIndex, oIndex, "specialTalent", e.target.value)}
                    >
                      <option value="">Select Talent</option>
                      {params.talents.map((t) => (
                        <option key={t._id} value={t._id}>{t.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button type="button" className="btn-secondary" style={{ width: '100%', borderStyle: 'dashed', background: 'none' }} onClick={() => addObject(aIndex)}>
            + Add Object to {area.name || 'this Area'}
          </button>
        </div>
      ))}
    </div>
  );
};

export default AreaSection;
