import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext';


const Register = () => {
  const {createUser} =use(AuthContext);
  

  const handelRegister = (e) =>{
    e.preventDefault();
    const name= e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(name,email,password);

    // createUserWithEmailAndPassword(auth,email,password)
    // .then(result=>{
    //   console.log(result)
    // })
    // .catch(error=>{
    //   console.log(error)
    // })
    createUser(email, password)
    .then(result=>{
      console.log(result)
    })
    .catch(error=>{
      console.log(error)
    })

  }

  return (
    <div>
      <div>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl text-center m-auto mt-10">
        <h1 className="text-3xl font-bold">Register Now!</h1>
        <div className="card-body">
          <form onSubmit={handelRegister} className="fieldset">
            <label className="label">Name</label>
            <input type="text" className="input" name='name' placeholder="Name"  />
            <label className="label">Email</label>
            <input type="email" className="input" name='email' placeholder="Email" />
            <label className="label">Password</label>
            <input type="password" className="input" name='password' placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Register</button>
          </form>
          <p>Already Have an account ? please <Link to='/login' className='text-blue-500 underline'>Login</Link></p>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Register;