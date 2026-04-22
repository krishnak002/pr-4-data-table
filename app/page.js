"use client";

import React, { useEffect, useState } from 'react'

const page = () => {
  const [user, setUser] = useState({});
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [hobby, setHobby] = useState([]);
  const [error, setError] = useState({});
  const [search, setSearch] = useState("");

  const handleChange = (event) => {
    let { name, value, checked } = event.target;

    if (name == 'hobby') {
      let newHobby = [...hobby];

      if (checked) {
        newHobby.push(value);
      } else {
        newHobby = newHobby.filter(val => val != value)
      }

      value = newHobby;
      setHobby(newHobby);
    }

    setUser({ ...user, [name]: value });
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    if (validation()) {
      let newList = [...list];

      if (editId == null) {
        newList = [...list, { ...user, id: Date.now() }];
      } else {
        newList = list.map((value) => {
          if (value.id == editId) return { ...user, id: editId };
          return value;
        })
        setEditId(null);
      }

      localStorage.setItem('users', JSON.stringify(newList));
      setList(newList);
      setUser({});
      setHobby([]);
      setSearch('');
      setError({});
    }
  }

  const handleDelete = (id) => {
    const newList = list.filter(val => val.id != id);
    localStorage.setItem('users', JSON.stringify(newList));
    setList(newList);
  }

  const handleEdit = (id) => {
    const data = list.find(val => val.id == id);
    setUser(data);
    setEditId(data.id);
    setHobby(data.hobby || []);
  }

  useEffect(() => {
    const oldData = JSON.parse(localStorage.getItem('users')) || [];
    setList(oldData);
  }, [])

  const validation = () => {
    let error = {};

    if (!user.name) error.name = 'Name is Required.'
    if (!user.email) error.email = 'Email is Required.'
    if (!user.password) error.password = 'Password is Required.'
    else if (user.password.length < 8) error.password = 'Password length Must be Atleast 8'
    if (!user.phone) error.phone = 'Number is Required.'
    if (!user.address) error.address = 'Address is Required.'
    if (!user.city) error.city = 'City is Required.'
    if (!user.gender) error.gender = 'Gender Must Be selected'
    if (!hobby || hobby.length === 0) error.hobby = 'Hobby should Mention'

    setError(error);
    return Object.keys(error).length == 0;
  }

  const Data = list.filter((item) => {
    const value = search.toLowerCase();

    return (
      item.name?.toLowerCase().includes(value)
    );
  });

  return (
    <div className='container'>
      <div className='row justify-content-center mt-5'>
        <div className='col-md-5'>
          <form method='post' onSubmit={handleSubmit}>
            <h2>{editId == null ? 'Add Data' : 'Update Data'}</h2>

            <div className='mb-3'>
              <label className='form-label'>Name</label>
              <input type='text' className='form-control' value={user.name || ''} onChange={handleChange} name='name' />
              {error.name && <span className='text-danger'>{error.name}</span>}
            </div>

            <div className='mb-3'>
              <label className='form-label'>Email</label>
              <input type='email' className='form-control' value={user.email || ''} onChange={handleChange} name='email' />
              {error.email && <span className='text-danger'>{error.email}</span>}
            </div>

            <div className='mb-3'>
              <label className='form-label'>Password</label>
              <input type='password' className='form-control' value={user.password || ''} onChange={handleChange} name='password' />
              {error.password && <span className='text-danger'>{error.password}</span>}
            </div>

            <div className='mb-3'>
              <label className='form-label'>Phone</label>
              <input type='text' className='form-control' value={user.phone || ''} onChange={handleChange} name='phone' />
              {error.phone && <span className='text-danger'>{error.phone}</span>}
            </div>

            <div className='mb-3'>
              <label className='form-label'>Address</label>
              <textarea className='form-control' value={user.address || ''} onChange={handleChange} name='address'></textarea>
              {error.address && <span className='text-danger'>{error.address}</span>}
            </div>

            <div className='mb-3'>
              <label className='form-label'>City</label>
              <select className='form-select' name='city' onChange={handleChange}>
                <option value="">Select City</option>
                <option selected={user.city == 'Surat'}>Surat</option>
                <option selected={user.city == 'Ahmedabad'}>Ahmedabad</option>
                <option selected={user.city == 'Rajkot'}>Rajkot</option>
                <option selected={user.city == 'Vadodara'}>Vadodara</option>
              </select>
            </div>

            <div className='mb-3'>
              <label className='form-label'>Gender</label>
              <div className="form-check form-check-inline ms-3">
                <input type="radio" name="gender" value='male' onChange={handleChange} checked={user.gender == 'male'} /> Male
              </div>
              <div className="form-check form-check-inline">
                <input type="radio" name="gender" value='female' onChange={handleChange} checked={user.gender == 'female'} /> Female
              </div>
            </div>

            <div className='mb-3'>
              <label className='form-label'>Hobby</label>
              <div className="form-check form-check-inline ms-3">
                <input type="checkbox" name="hobby" value='reading' onChange={handleChange} checked={hobby.includes('reading')} /> Reading
              </div>
              <div className="form-check form-check-inline">
                <input type="checkbox" name="hobby" value='dancing' onChange={handleChange} checked={hobby.includes('dancing')} /> Dancing
              </div>
              <div className="form-check form-check-inline">
                <input type="checkbox" name="hobby" value='coding' onChange={handleChange} checked={hobby.includes('coding')} /> Coding
              </div>
            </div>

            <button className='btn btn-primary w-100'>
              {editId == null ? 'Add Data' : 'Update'}
            </button>
          </form>
        </div>
      </div>
      <div className='row justify-content-center mt-5'>
        <div className='col-md-4'>
          <span className='fw-bold fs-5'> Search Data</span>
          <div className='mb-3'>
            <input
              type='text'
              className='form-control'
              placeholder='Search...'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className='row justify-content-start mb-5'>
        <div className='col-md-12'>
          <table className='table table-bordered table-striped'>
            <thead>
              <tr>
                <th>Sr. No</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>City</th>
                <th>Address</th>
                <th>Gender</th>
                <th>Hobby</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {
                Data.length > 0
                  ?
                  Data.map((value, index) => (
                    <tr key={value.id}>
                      <td>{index + 1}</td>
                      <td>{value.name}</td>
                      <td>{value.email}</td>
                      <td>{value.phone}</td>
                      <td>{value.city}</td>
                      <td>{value.address}</td>
                      <td>{value.gender}</td>
                      <td>{value.hobby?.join(', ')}</td>
                      <td>
                        <button className='btn btn-outline-danger btn-sm me-2' onClick={() => handleDelete(value.id)}>Delete</button>
                        <button className='btn btn-outline-warning btn-sm' onClick={() => handleEdit(value.id)}>Edit</button>
                      </td>
                    </tr>
                  ))
                  :
                  <tr>
                    <td colSpan={9} className='text-center fw-bold'>Data Not Found.</td>
                  </tr>
              }
            </tbody>
          </table>

        </div>
      </div >
    </div >
  )
}

export default page;