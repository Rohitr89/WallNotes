import React, { useState } from 'react';
import {useNavigate} from 'react-router-dom'
import Alert from './Alert'
const Login = () =>{
    let host = 'http://localhost:5000';
    const[cred,setCred] = useState({email:"",password:""});
    let history = useNavigate();
    const handleOnChange = (e) =>{
        const{name,value} = e.target;
        setCred({...cred,[name]:value});
    }

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try {
            const res = await fetch(`${host}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                    "auth-token": 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjU0MjE4MWE3MjRmNjRlZWU3NGUxNTBjIn0sImlhdCI6MTcwMDM4OTc1NSwiZXhwIjoxNzAwMzkzMzU1fQ.15F_SdID9sGnvTwehYeuV0_0wMk4ulxPRm7EVLcpSro'
                },
                body: JSON.stringify({email:cred.email, password:cred.password})
                
            });
            const json = await res.json();
            console.log(json);
            if(json.success){
                localStorage.setItem('token',json.authToken);
                history('/');
            }
            else{
                alert("Invalid cred");
                <Alert/>
            }
        }
        catch (error) {
            console.log(error);
        }
        
    }
    return(
        <div  className= "container d-flex justify-content-center align-items-center m-5 ">
            <form className= "border rounded  p-4" onSubmit = {handleSubmit} style={{ maxWidth: '30%' }}>
                <div className="form-group " >
                    <h4 className='App'><em>Login Page</em></h4>
                    <label htmlFor="email" className='mt-4'><em><b>Email address:</b></em></label>
                    <input type="email" className="form-control mt-2" value= {cred.email} onChange = {handleOnChange} id="email" name = "email" size="10" aria-describedby="emailHelp" placeholder="Enter email"/>
                    <p className=" mb-3 font-weight-light" ><small id="emailHelp" className=" mb-3 font-weight-light">We'll never share your email with anyone else.</small></p>
                </div>

                <div className="form-group">
                    <label htmlFor="password" className=''><em><b>Password:</b></em></label>
                    <input type="password" className="form-control my-2 "value = {cred.password} onChange = {handleOnChange} id="password" name = "password" placeholder="Password"/>
                </div>

                <button type="submit"  className="btn btn-primary mb-4">Submit</button>
                </form>
            </div>
    );

}
export default Login;