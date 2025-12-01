import React from 'react'

const Application = () => {
  return (
    <>
      <h1>Job application form</h1>
      <h2>Section 1</h2>
      <p>All fields are mandatory</p>
      <span title='close'>X</span>
      <img src="https://via.placeholder.com/150" alt="a person with laptop"  />
      <form action="">
        <div className="">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" />
        </div>
        <div className="">
          <label htmlFor="surname">Surname</label>
          <input type="text" id="surname" value={'shaybah'} onChange={() => {}}/>
        </div>
        <div className="">
          <label htmlFor="middlename">Middlename</label>
          <input type="text" id="middlename" placeholder="Middlename" />
        </div>
        <div className="">
          <label htmlFor="bio">Bio</label>
          <textarea id="bio" name="bio"></textarea>
        </div>
        <div className="">
          <label htmlFor="job-location">Job location</label>
          <select name="" id="job-location">
            <option value="">Select a country</option>
            <option value="US">United States</option>
            <option value="GB">United Kingdom</option>
            <option value="CA">Canada</option>
            <option value="IN">India</option>
            <option value="AU">Australia</option>
          </select>
        </div>
        <div className="">
          <label>
            <input type="checkbox" name="" id="terms" />I agree to the terms and
            conditon
          </label>
        </div>
        <button>Submit</button>
      </form>
    </>
  );
}

export default Application