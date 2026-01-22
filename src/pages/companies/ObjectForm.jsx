const ObjectForm = ({ objects, setObjects }) => {
  const addObject = () => {
    setObjects([
      ...objects,
      {
        objectName: "",
        frequency: "",
        employee: "",
        serviceType: "",
        shiftName: "",
        specialTalent: "",
        newImagesCount: 0,
        existingImages: [],
      },
    ]);
  };

  const updateObject = (i, key, value) => {
    const copy = [...objects];
    copy[i][key] = value;
    setObjects(copy);
  };

  return (
    <>
      {objects.map((obj, i) => (
        <div key={i} className="object-box">
          <input placeholder="Object Name" onChange={(e) => updateObject(i, "objectName", e.target.value)} />
          <input placeholder="Frequency ID" onChange={(e) => updateObject(i, "frequency", e.target.value)} />
          <input placeholder="Employee ID" onChange={(e) => updateObject(i, "employee", e.target.value)} />
          <input placeholder="Service Type ID" onChange={(e) => updateObject(i, "serviceType", e.target.value)} />
          <input placeholder="Shift ID" onChange={(e) => updateObject(i, "shiftName", e.target.value)} />
          <input placeholder="Talent ID" onChange={(e) => updateObject(i, "specialTalent", e.target.value)} />
          <input
            type="number"
            placeholder="New Images Count"
            onChange={(e) => updateObject(i, "newImagesCount", e.target.value)}
          />
        </div>
      ))}

      <button type="button" onClick={addObject}>
        + Add Object
      </button>
    </>
  );
};

export default ObjectForm;
