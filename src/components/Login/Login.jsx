import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from './../../contexts/AuthContext';

const Login = () => {

  const {signInUser} = use(AuthContext);  

 const  handelLogin = (e) => {
  e.preventDefault();  
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email,password);

    signInUser(email, password)
     .then(result => {
      console.log(result.user);
     })
     .catch(error => {
      console.log(error)
     })
 }

  return (
    <div>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl text-center m-auto mt-10">
        <h1 className="text-3xl font-bold">Login now!</h1>
        <div className="card-body">
          <form onSubmit={handelLogin} className="fieldset">
            <label className="label">Email</label>
            <input type="email" name="email" className="input" placeholder="Email" />
            <label className="label">Password</label>
            <input type="password" name="password" className="input" placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </form>
          <p>New to this site ? please <Link to='/register' className='text-blue-500 underline'>Register</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
