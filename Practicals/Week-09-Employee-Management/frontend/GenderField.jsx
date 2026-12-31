import React, { useId } from 'react';

export default function GenderField() {
  const id = useId();
  return <label><span id={id}>Gender</span><select aria-labelledby={id} name="gender" defaultValue="" required>
    <option value="" disabled>Select a gender</option>
    <option>Female</option><option>Male</option><option>Other</option>
  </select></label>;
}

