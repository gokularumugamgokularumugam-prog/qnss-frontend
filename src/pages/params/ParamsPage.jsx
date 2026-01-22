import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  getFrequencyById,
  getServiceById,
  getShiftById,
  getTalentById,
} from "../../services/masterService";

const ParamsPage = () => {
  const { frequencyId, serviceId, shiftId, talentId } = useParams();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    frequency: null,
    service: null,
    shift: null,
    talent: null,
  });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [freqRes, serviceRes, shiftRes, talentRes] = await Promise.all([
        getFrequencyById(frequencyId),
        getServiceById(serviceId),
        getShiftById(shiftId),
        getTalentById(talentId),
      ]);

      setData({
        frequency: freqRes.data.frequency,
        service: serviceRes.data.service,
        shift: shiftRes.data.shift,
        talent: talentRes.data.talent,
      });
    } catch (error) {
      console.error("Error loading params:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="container">
      <h1 className="page-title">Master Params Details</h1>

      <div className="grid-4">
        <InfoCard title="Frequency" data={data.frequency} />
        <InfoCard title="Service Type" data={data.service} />
        <InfoCard title="Shift" data={data.shift} />
        <InfoCard title="Talent" data={data.talent} />
      </div>
    </div>
  );
};

export default ParamsPage;

/* ---------- REUSABLE CARD ---------- */
const InfoCard = ({ title, data }) => {
  if (!data) return <div className="card">No Data</div>;

  return (
    <div className="card">
      <h3>{title}</h3>

      {Object.entries(data).map(([key, value]) => (
        key !== "_id" && key !== "__v" && (
          <p key={key}>
            <strong>{formatLabel(key)}:</strong> {value}
          </p>
        )
      ))}
    </div>
  );
};

/* ---------- UTILS ---------- */
const formatLabel = (text) =>
  text.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
