import axios from 'axios';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Loader } from './Loader';
import { Bounce, toast, ToastContainer } from 'react-toastify';

export const Login = () => {

    const navigate = useNavigate();
    const { register, handleSubmit, reset } = useForm();
    const [isLoading, setIsLoading] = useState(false);
    const submitHandler = async (data) => {
        setIsLoading(true);
        const res = await axios.post('https://dummyjson.com/auth/login', data);
        if (res.status === 200) {
            localStorage.setItem('accessToken', res.data.accessToken);
            setIsLoading(false);
            navigate('/dashboard');
        } else {
            toast.error(' Invalide Credentials.', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "colored",
                transition: Bounce,
            });
        }
    }

    return (
        <>
            {/* Section: Design Block */}
            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
                transition={Bounce}
            />
            <section className="">
                {isLoading && <Loader />}
                {/* Jumbotron */}
                <div
                    className="px-4 py-5 px-md-5 text-center text-lg-start min-vh-100 d-felx align-item-center"
                    style={{ backgroundColor: "hsl(0, 0%, 96%)", display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                >
                    <div className="container">
                        <div className="row gx-lg-5 align-items-center">
                            <div className="col-lg-6 mb-5 mb-lg-0">
                                <h1 className="my-5 display-3 fw-bold ls-tight">
                                    Best offers <br />
                                    <span className="text-primary">of your choise</span>
                                </h1>
                                <p style={{ color: "hsl(217, 10%, 50.8%)" }}>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet,
                                    itaque accusantium odio, soluta, corrupti aliquam quibusdam
                                    tempora at cupiditate quis eum maiores libero veritatis? Dicta
                                    facilis sint aliquid ipsum atque?
                                </p>
                            </div>
                            <div className="col-lg-6 mb-5 mb-lg-0">
                                <div className="card">
                                    <div className="card-body py-5 px-md-5">
                                        <form onSubmit={handleSubmit(submitHandler)}>
                                            {/* username input */}
                                            <div data-mdb-input-init="" className="form-outline mb-4">
                                                <input
                                                    type="text"
                                                    id="form3Example3"
                                                    className="form-control"
                                                    placeholder='Username'
                                                    {...register('username')}
                                                />
                                            </div>
                                            {/* Password input */}
                                            <div data-mdb-input-init="" className="form-outline mb-4">
                                                <input
                                                    type="password"
                                                    id="form3Example4"
                                                    className="form-control"
                                                    placeholder='Password'
                                                    {...register('password')}
                                                />
                                            </div>
                                            {/* Submit button */}
                                            <div data-mdb-input-init="" className="form-outline mb-4">
                                                <input
                                                    type="submit"
                                                    id="form3Example4"
                                                    className="form-control btn btn-primary"
                                                    value="Log in"
                                                />
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Jumbotron */}
            </section>
            {/* Section: Design Block */}
        </>
    )
}
