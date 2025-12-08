import React, { useState } from 'react';
import { TextField, Button, RadioGroup, FormControlLabel, Radio, Select, MenuItem, InputLabel, FormControl } from '@mui/material';

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: '', age: '', phone: '', email: '', address: '',
    gender: 'Male', fathername: '', membership_plan: '1 month',
    start_date: '', due_date: '', slot: 'morning'
  });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(process.env.REACT_APP_API_URL + '/api/register', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      console.log(data)
      if (data.success) {
        alert('Registered: ' + data.message);
        // reset or redirect
      } else {
        alert('Error: ' + JSON.stringify(data));
      }
    } catch (err) {
      console.error(err);
      alert('Network error');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 600, margin: '24px auto', display:'grid', gap:12 }}>
        <h1>GYM Registration Form</h1>
      <TextField label="Name" name="name" value={form.name} onChange={handle} required />
      <TextField label="Father's Name" name="fathername" value={form.fathername} onChange={handle} />
      <TextField label="Age" type="number" name="age" value={form.age} onChange={handle} />
      <TextField label="Phone" name="phone" value={form.phone} onChange={handle} required />
      <TextField label="Email" name="email" value={form.email} onChange={handle} />
      <TextField label="Address" name="address" value={form.address} onChange={handle} multiline rows={2} />
      <div>
        <label>Gender</label>
        <RadioGroup row name="gender" value={form.gender} onChange={handle}>
          <FormControlLabel value="Male" control={<Radio />} label="Male" />
          <FormControlLabel value="Female" control={<Radio />} label="Female" />
          <FormControlLabel value="Other" control={<Radio />} label="Other" />
        </RadioGroup>
      </div>

      <FormControl>
        <InputLabel id="plan-label">Membership plan</InputLabel>
        <Select labelId="plan-label" label="Membership plan" name="membership_plan" value={form.membership_plan} onChange={handle}>
          <MenuItem value="1 month">1 month</MenuItem>
          <MenuItem value="3 month">3 month</MenuItem>
        </Select>
      </FormControl>

      <div>
        <label>Start date</label>
        <input type="date" name="start_date" value={form.start_date} onChange={handle} />
      </div>
      <div>
        <label>Due date</label>
        <input type="date" name="due_date" value={form.due_date} onChange={handle} />
      </div>

      <FormControl>
        <InputLabel id="slot-label">Slot</InputLabel>
        <Select labelId="slot-label" label="Slot" name="slot" value={form.slot} onChange={handle}>
          <MenuItem value="morning">Morning</MenuItem>
          <MenuItem value="evening">Evening</MenuItem>
        </Select>
      </FormControl>

      <Button variant="contained" type="submit">Submit</Button>
    </form>
  );
}
