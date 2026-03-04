import React from 'react'
import { FaCheck, FaGoogle, FaApple, FaMeta } from 'react-icons/fa6';
import { AiOutlineEyeInvisible } from 'react-icons/ai';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    let navigate = useNavigate();

    let submitHandler = () =>{
        navigate("/dashboard")
    }

  return (
    <>
    <div className="min-h-screen bg-teal-800 dark:bg-gray-950 flex items-center justify-center p-6 text-white font-sans">
      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center gap-12">
        
        <div className="flex-1 space-y-8">
          <h1 className="text-5xl font-bold leading-tight text-white dark:text-gray-100">
            Expert level Cybersecurity <br /> 
            in <span className="text-teal-400 dark:text-teal-300">hours</span> not weeks.
          </h1>
          
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white dark:text-gray-100">What's included</h3>
            <ul className="space-y-4">
              {[
                "Effortlessly spider and map targets to uncover hidden security flaws",
                "Deliver high-quality, validated findings in hours, not weeks.",
                "Generate professional, enterprise-grade security reports automatically."
              ].map((text, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-300 dark:text-gray-400">
                  <div className="mt-1 bg-teal-900/50 dark:bg-teal-900 p-1 rounded-full">
                    <FaCheck className="text-teal-400 dark:text-teal-300 text-xs" />
                  </div>
                  <span className="text-lg">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-10 flex items-center gap-2">
            <span className="text-teal-400 dark:text-teal-300 text-xl">★</span>
            <span className="font-bold text-white dark:text-gray-100">Trustpilot</span>
            <span className="text-gray-400 dark:text-gray-500 ml-4">Rated 4.5/5.0 <span className="text-xs">(100k+ reviews)</span></span>
          </div>
        </div>

        <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl p-8 text-gray-900 dark:text-gray-100 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Sign up</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Already have an account? <a href="#" className="text-teal-600 dark:text-teal-400 font-medium hover:underline">Log in</a>
            </p>
          </div>

          <form className="space-y-4" onSubmit={submitHandler}>
            <input 
              type="text" 
              placeholder="First name*" 
              required
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all"
            />
            <input 
              type="text" 
              placeholder="Last name*"
              required
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all"
            />
            <input 
              type="email" 
              placeholder="Email address*" 
              required
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all"
            />
            <div className="relative">
              <input 
                type="password" 
                required
                placeholder="Password (8+ characters)*" 
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all"
              />
              <AiOutlineEyeInvisible className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-xl cursor-pointer" />
            </div>

            <div className="flex items-start gap-3 py-2">
              <input type="checkbox" className="mt-1 accent-teal-600 dark:accent-teal-500 cursor-pointer" id="terms" />
              <label htmlFor="terms" className="text-xs text-gray-600 dark:text-gray-400 leading-tight">
                I agree to Aps's <a href="#" className="text-blue-600 dark:text-blue-400 underline">Terms & Conditions</a> and acknowledge the <a href="#" className="text-blue-600 dark:text-blue-400 underline">Privacy Policy</a>
              </label>
            </div>

            <button className="w-full bg-teal-600 dark:bg-teal-700 text-white cursor-pointer font-bold py-3 rounded-full hover:bg-teal-700 dark:hover:bg-teal-600 transition-colors shadow-lg "
            type='submit'
            >
              Create account
            </button>
          </form>

          <div className="flex justify-between gap-4 mt-8">
            <button className="flex-1 flex justify-center cursor-pointer py-3 bg-black dark:bg-gray-700 text-white rounded-full hover:opacity-80 transition-all">
              <FaApple className="text-2xl" />
            </button>
            <button className="flex-1 flex justify-center cursor-pointer py-3 bg-gray-200 dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-full hover:bg-gray-300 dark:hover:bg-gray-500 transition-all">
              <FaGoogle className="text-2xl text-red-500" />
            </button>
            <button className="flex-1 flex justify-center cursor-pointer py-3 bg-blue-600 dark:bg-blue-700 text-white rounded-full hover:opacity-90 transition-all">
              <FaMeta className="text-2xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Login