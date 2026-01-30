import React from 'react';
import {
  useCreateUserWithEmailAndPassword,
  useSignInWithEmailAndPassword,
  useSignInWithGoogle,
  useUpdateProfile,
} from 'react-firebase-hooks/auth';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import auth from '../../firebase.init';

const CreateAccount = () => {
  const [signInWithGoogle, gUser, gLoading, gError] = useSignInWithGoogle(auth);

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const [createUserWithEmailAndPassword, user, loading, error] =
    useCreateUserWithEmailAndPassword(auth);
  const [signInWithEmailAndPassword] = useSignInWithEmailAndPassword(auth);

  const [updateProfile, updating, updateError] = useUpdateProfile(auth);
  const navigate = useNavigate();
  const location = useLocation();

  let from = location.state?.from?.pathname || '/';

  let signInError;
  if (gUser) {
    navigate('/');
  }

  const createDBUser = (name, email) => {
    fetch(
      `http://localhost:5000/create-user/${email}`,
      {
        method: 'PUT',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      }
    )
      .then(res => res.json())
      .then(data => {
        toast.success('Updated profile');
        navigate('/');
      });
  };

  const onSubmit = async data => {
    // console.log(data.email, data.password, data.name);
    await createUserWithEmailAndPassword(data.email, data.password);
    await signInWithEmailAndPassword(data.email, data.password);
    await updateProfile({ displayName: data.name });
    await createDBUser(data.name, data.email);
  };
  return (
    <div
      style={{
        background: `url("https://t3.ftcdn.net/jpg/05/57/08/08/360_F_557080866_FWvMgKnRkYyeSxKxvRtS8fL99b7NHb9o.jpg")`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
      // className="h-screen"
    >
      <div className="flex justify-center  pb-32">
        <div className="flex  justify-center  ">
          <div className="card  shadow-2xl bg-violet-50 mt-10 shadow-blue-900">
            <div className="card-body">
              <div className="flex justify-center text-xl font-extrabold">
             <h1>Sign Up</h1>
              </div>
              {/* <h2 className="text-center text-2xl font-bold">SignUp</h2> */}

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className='flex gap-7'>
                  <div>
                    <div className="form-control w-full max-w-xs">
                      <label className="label">
                        <span className="label-text">Name</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Your name"
                        className="input w-[400px] input-bordered bg-white  max-w-xs"
                        {...register('name', {
                          required: {
                            value: true,
                            message: 'Name is Required',
                          },
                        })}
                      />
                      <label className="label">
                        {errors.name?.type === 'required' && (
                          <span className="label-text-alt text-red-500">
                            {errors.name.message}
                          </span>
                        )}
                      </label>
                    </div>
                    <div className="form-control w-full max-w-xs">
                      <label className="label">
                        <span className="label-text">Email</span>
                      </label>
                      <input
                        type="email"
                        placeholder="Your Email"
                        className="input input-bordered bg-white w-full max-w-xs"
                        {...register('email', {
                          required: {
                            value: true,
                            message: 'Email is Required',
                          },
                          pattern: {
                            value: /[a-z0-9]+@[a-z]+\.[a-z]{2,3}/,
                            message: 'Provide a valid Email',
                          },
                        })}
                      />
                      <label className="label">
                        {errors.email?.type === 'required' && (
                          <span className="label-text-alt text-red-500">
                            {errors.email.message}
                          </span>
                        )}
                        {errors.email?.type === 'pattern' && (
                          <span className="label-text-alt text-red-500">
                            {errors.email.message}
                          </span>
                        )}
                      </label>
                    </div>
                  </div>
                  <div>
                    {/* phone */}
                    <div className="form-control w-full max-w-xs">
                      <label className="label">
                        <span className="label-text">Phone</span>
                      </label>
                      <input
                        type="phone"
                        placeholder="Phone"
                        className="input input-bordered bg-white w-[400px] max-w-xs"
                        {...register('phone', {
                          required: {
                            value: true,
                            message: 'Phone is Required',
                          },
                          minLength: {
                            value: 11,
                            message: 'Phone Must be 11 characters ',
                          },
                        })}
                      />
                      <label className="label">
                        {errors.phone?.type === 'required' && (
                          <span className="label-text-alt text-red-500">
                            {errors.phone.message}
                          </span>
                        )}
                        {errors.phone?.type === 'minLength' && (
                          <span className="label-text-alt text-red-500">
                            {errors.phone.message}
                          </span>
                        )}
                      </label>
                    </div>
                    {/* password */}
                    <div className="form-control w-full max-w-xs">
                      <label className="label">
                        <span className="label-text">Password</span>
                      </label>
                      <input
                        type="password"
                        placeholder="Password"
                        className="input input-bordered bg-white w-full max-w-xs"
                        {...register('password', {
                          required: {
                            value: true,
                            message: 'Password is Required',
                          },
                          minLength: {
                            value: 6,
                            message: 'Must be 6 characters or longer',
                          },
                        })}
                      />
                      <label className="label">
                        {errors.password?.type === 'required' && (
                          <span className="label-text-alt text-red-500">
                            {errors.password.message}
                          </span>
                        )}
                        {errors.password?.type === 'minLength' && (
                          <span className="label-text-alt text-red-500">
                            {errors.password.message}
                          </span>
                        )}
                      </label>
                    </div>
                  </div>
                </div>
                {signInError}
                <input
                  className="btn w-full text-white"
                  type="submit"
                  value="Sign Up"
                />
              </form>
              <p>
                <small>
                  Already Have an Account ?{' '}
                  <Link to="/login" className="text-orange-600 font-bold">
                    Please Login
                  </Link>
                </small>
              </p>
              {/* <div className="divider">OR</div>
            <button
              onClick={() => signInWithGoogle()}
              className="btn btn-outline font-black "
            >
              Continue With Google
            </button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
