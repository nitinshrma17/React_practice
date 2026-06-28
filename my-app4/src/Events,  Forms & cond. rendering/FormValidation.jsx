import React, { useState } from 'react'
import './FormValidation.css'

function FormValidation() {

    const [fname, setFname] = useState("")
    const [lname, setLname] = useState("")

    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [cpass, setCpass] = useState("")

    const [age, setAge] = useState("")
    const [mobile, setMobile] = useState("")
    const [gen, setGen] = useState("")

    const [course, setCourse] = useState("")
    const [skill, setSkill] = useState([])

    const [address, setAddress] = useState("")

    const [terms, setTerms] = useState(false);

    // const [detail, setDetail] = useState(null)

    function handleSubmit(e) {
        e.preventDefault();

        // First Name
        if (fname === "") {
            alert("First Name is required");
            return;
        }

        if (fname.length < 3) {
            alert("First Name must contain at least 3 characters");
            return;
        }

        if (!/^[A-Za-z]+$/.test(fname)) {
            alert("Only alphabets are allowed in First Name");
            return;
        }

        // Last Name
        if (lname === "") {
            alert("Last Name is required");
            return;
        }

        if (lname.length < 2) {
            alert("Last Name must contain at least 2 characters");
            return;
        }

        if (!/^[A-Za-z]+$/.test(lname)) {
            alert("Numbers are not allowed in Last Name");
            return;
        }

        // Email
        if (email === "") {
            alert("Email is required");
            return;
        }

        if (
            !email.includes("@") ||
            !(email.endsWith(".com") || email.endsWith(".in"))
        ) {
            alert("Invalid Email");
            return;
        }

        // Password
        if (pass === "") {
            alert("Password is required");
            return;
        }

        if (pass.length < 8) {
            alert("Password must be at least 8 characters");
            return;
        }

        if (!/[A-Z]/.test(pass)) {
            alert("Password must contain one uppercase letter");
            return;
        }

        if (!/[a-z]/.test(pass)) {
            alert("Password must contain one lowercase letter");
            return;
        }

        if (!/[0-9]/.test(pass)) {
            alert("Password must contain one number");
            return;
        }

        if (!/[!@#$%^&*(),.?":{}|<>]/.test(pass)) {
            alert("Password must contain one special character");
            return;
        }

        // Confirm Password
        if (cpass === "") {
            alert("Confirm Password is required");
            return;
        }

        if (cpass.includes(" ")) {
            alert("Spaces are not allowed in Confirm Password");
            return;
        }

        if (pass !== cpass) {
            alert("Passwords do not match");
            return;
        }

        // Age
        if (age === "") {
            alert("Age is required");
            return;
        }
        if(isNaN(age)){
            alert("Age must be a number")
            return ;
        }

        if (Number(age) <= 18 || Number(age) >= 60) {
            alert("Age must be greater than 18 and less than 60");
            return;
        }

        // Mobile
        if (mobile === "") {
            alert("Mobile Number is required");
            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(mobile)) {
            alert("Invalid Mobile Number");
            return;
        }

        // Gender
        if (gen === "") {
            alert("Please select Gender");
            return;
        }

        // Course
        if (course === "") {
            alert("Please select Course");
            return;
        }

        // Skills
        if (skill.length < 2) {
            alert("Select at least 2 skills");
            return;
        }

        if (skill.length > 4) {
            alert("Maximum 4 skills allowed");
            return;
        }

        // Address
        if (address === "") {
            alert("Address is required");
            return;
        }

        if (address.length < 20) {
            alert("Address must contain at least 20 characters");
            return;
        }

        if (address.length > 150) {
            alert("Address cannot exceed 150 characters");
            return;
        }

        // Terms
        if (!terms) {
            alert("Please accept Terms & Conditions");
            return;
        }

        alert("Registration Successful");
    }

    function handleSkills(e) {

        const value = e.target.value

        if (e.target.checked) {
            setSkill([...skill, value])
        } else {
            setSkill(skill.filter((s) => s !== value))
        }
    }


    return (
        <>
            <form onSubmit={handleSubmit}>

                <label htmlFor="">First Name : </label>
                <input type="text" placeholder='First Name' value={fname} onChange={(e) => setFname(e.target.value)} />
                <br />

                <label htmlFor="">Last Name : </label>
                <input type="text" placeholder='Last Name' value={lname} onChange={(e) => setLname(e.target.value)} />
                <br />

                <label htmlFor="">Email : </label>
                <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                <br />

                <label htmlFor="">Password : </label>
                <input type="password" placeholder='Enter Password' value={pass} onChange={(e) => setPass(e.target.value)} />
                <br />

                <label htmlFor="">Confirm Password : </label>
                <input type="password" placeholder='Confirm Password' value={cpass} onChange={(e) => setCpass(e.target.value)} />
                <br />

                <label htmlFor="">Age : </label>
                <input type="number" placeholder='Enter Age' value={age} onChange={(e) => setAge(e.target.value)} />
                <br />

                <label htmlFor="">Mobile Number : </label>
                <input type="number" placeholder='Enter Mobile Number' value={mobile} onChange={(e) => setMobile(e.target.value)} />
                <br />

                <div className='radio-group' style={{ display: "flex" }}>
                    <label htmlFor="">Gender</label>
                    <div >
                        <input type="radio" name='gen' value={"Male"} onChange={(e) => setGen(e.target.value)} />Male
                        <br />
                        <input type="radio" name='gen' value={'Female'} onChange={(e) => setGen(e.target.value)} />Female
                        <br />
                        <input type="radio" name='gen' value={'Others'} onChange={(e) => setGen(e.target.value)} />Others
                    </div>
                </div>
                <br />

                <label htmlFor=""> Course </label>
                <select value={course} onChange={(e) => setCourse(e.target.value)}>
                    <option value="">Select Course</option>
                    <option value="React">React</option>
                    <option value="Node">Node</option>
                    <option value="MERN">MERN</option>
                    <option value="Java">Java</option>
                </select>
                <br />

                <div className='checkbox-group' style={{ display: "flex" }}>
                    <label htmlFor="">Skills</label>
                    <div>
                        <input type="checkbox" value="HTML" onChange={handleSkills} />HTML
                        <input type="checkbox" value="CSS" onChange={handleSkills} />CSS
                        <input type="checkbox" value="JavaScript" onChange={handleSkills} />JavaScript
                        <input type="checkbox" value="React" onChange={handleSkills} />React
                    </div>
                </div>
                <br />

                <label htmlFor="">Address</label>
                <br />
                <textarea name="" id="" value={address} onChange={(e) => setAddress(e.target.value)} placeholder='Enter Address'></textarea>
                <br />

                <label htmlFor="">Terms and Conditions</label>
                <br />
                <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />I Agree
                <br />

                <button type='submit'>Submit</button>
            </form>

            {/* {
                detail && detail.pass && detail.email && (
                    <div>
                        <h1>Email : {detail.email}</h1>
                        <h1>Password : {detail.pass}</h1>
                    </div>
                )


            } */}
        </>
    )
}

export default FormValidation
