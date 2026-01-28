import  { useState } from 'react';
import FormRow from './FormRow';

const PasswordInput = ({label, placeholder,defaultValue}) => {
    const [passwordVisible, setPasswordVisible] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };

    return (
        <div  >
            <div className="w-full">
                <div className=" rounded-lg shadow-md">
                    <label htmlFor="password" className="block text-white text-sm font-bold mb-2">{label}</label>
                    <div className="relative">
                        <FormRow
                            type={passwordVisible ? 'text' : 'password'}
                            id="password"
                            // name="password"
                            defaultValue={defaultValue}
                            className=" focus:outline-none bg-[#0F0F14]  rounded-lg  py-3 px-5 pr-8 w-full  placeholder:text-[#585858] placeholder:text-[13px] placeholder:px-0 text-[14px] font-[400] text-white    "
                            placeholder={placeholder}
                        />
                        <div className='mx-4'>
                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            className="absolute inset-y-0 right-0 px-3 py-2 text-[#5B53FF] focus:outline-none"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-3 w-3"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                {passwordVisible ? (
                                    <path d="M2.094 10.94A8.942 8.942 0 0010 16a8.942 8.942 0 007.906-5.06C16.928 7.043 13.614 4 10 4S3.072 7.043 2.094 10.94zM10 14a6 6 0 110-12 6 6 0 010 12zm0-10a4 4 0 100 8 4 4 0 000-8zM10 6a3.993 3.993 0 00-3 1.354L10 10.414l3-3.06A3.993 3.993 0 0010 6z" />
                                ) : (
                                    <path d="M10 3a7 7 0 00-7 7 7 7 0 0014 0 7 7 0 00-7-7zm0 12a5 5 0 100-10 5 5 0 000 10zM10 7a3 3 0 100 6 3 3 0 000-6z" />
                                )}
                            </svg>
                        </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PasswordInput;
