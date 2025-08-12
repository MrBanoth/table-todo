import React from 'react';

function Table({ data }) {
  const [typedData, setTypedData] = React.useState(data);
  const [originalData, setOriginalData] = React.useState(data);



  //for todoupdate data usestate var
  let [id , setId] = React.useState('');
  let [name , setName] = React.useState('');
  let [email , setEmail] = React.useState('');
  let [gender , setGender] = React.useState('');
  let [age , setAge] = React.useState('');

  React.useEffect(() => {
    setTypedData(data);
    setOriginalData(data);
  }, [data]);

  function handleOnchange(e) {
    const searchedText = e.target.value;

    if (searchedText === '') {
      setTypedData(originalData);
    } else {
      const filteredData = originalData.filter(item =>
        item.email.toLowerCase().includes(searchedText.toLowerCase())
      );
      setTypedData(filteredData);
    }
  }

  function handleEdit(user) {
  setId(user.id);
  setName(user.firstName);
  setEmail(user.email);
  setGender(user.gender);
  setAge(user.age);
}

function handleDelete(user) {
  const updatedData = originalData.filter(item => item.id !== user.id);
  setOriginalData(updatedData);
  setTypedData(updatedData);
}


function handleUpdate(e) {
  e.preventDefault();

  // Create a copy of the original data
  let updatedData = originalData.map(item => {
    if (item.id === id) {
      // Update the matching row
      return {
        ...item,
        firstName: name,
        email: email,
        gender: gender,
        age: age
      };
    }
    return item; // Keep other rows the same
  });

  // Save the updated array to state
  setOriginalData(updatedData);
  setTypedData(updatedData);
}

 

  return (
    <div className="row mt-3">
      {/* Table Column */}
      <div className="col-9  p-3">
        <input
          type="text"
          placeholder="Search by email"
          onChange={handleOnchange}
          className="form-control mb-3"
        />
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Gender</th>
              <th>Age</th>
            </tr>
          </thead>
         <tbody>
  {typedData.map(user => (
    <tr key={user.id}>
      <td className="fw-bold">{user.id}</td>
      <td>{user.firstName}</td>
      <td>{user.email}</td>
      <td>{user.gender}</td>
      <td>{user.age}</td> 
      <td 
        onClick={() => handleEdit(user)} 
        className="me-2 ms-2 btn btn-warning"
      >
        Edit
      </td>
      <td 
        onClick={() => handleDelete(user)}
        className="btn btn-danger"
      >
        Delete
      </td>
    </tr>
  ))}
</tbody>

        </table>
      </div>

      {/* Form Column */}
      <div className="col-3  text-center bg-light shadow-sm p-3">
        <form>
          <label>Id:</label>
          <input type="text"value={id} onChange={(e) => setId(e.target.value)}  placeholder="Id" className="form-control mb-3" />

          <label>Name:</label>
          <input type="text"  value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="form-control mb-3" />

          <label>Email:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="form-control mb-3" />

          <label>Gender:</label>
          <input type="text"  value={gender} onChange={(e) => setGender(e.target.value)} placeholder="Gender" className="form-control mb-3" />

          <label>Age:</label>
          <input type="number" value={age} onChange={(e) => setAge(e.target.value)}  placeholder="Age" className="form-control mb-3" />

          <button onClick={handleUpdate} type="submit" className="btn btn-warning">Update Data</button>
        </form>
      </div>
    </div>
  );
}

export default Table;
