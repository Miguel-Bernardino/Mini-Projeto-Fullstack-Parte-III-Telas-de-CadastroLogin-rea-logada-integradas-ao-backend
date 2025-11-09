/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import  type { FormInput, IFormProps } from './LoginForm_types';
import TextInput from '../TextInput/TextInput' 
import SubimitDateButton from '../SubimitFormButton/SubimitFormButton'
import styles from '../../styles/Form/Form.module.css'

const LoginForm: React.FC<IFormProps> = ({ onSubmit }) => {

    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors },
    } = useForm<FormInput>();
        

    const submitHandler: SubmitHandler<FormInput> = (data) => {
        onSubmit(data);
    };

    return (

        <div className="flex flex-col gap-[2vh]">
            <header>

                <h1 className={styles.loginTxt}> LOGIN </h1>
                
            </header>

            <form onSubmit={handleSubmit(submitHandler)} className={styles.form}>
                <header className={styles.header}> 

                    <TextInput {...register("email",{
                        required: "This field is required",
                        validate: (value) => {
                            if (/\s/.test(value)) return "Email must not contain spaces.";
                            if (/[^\x00-\x7F]/.test(value)) return "No accented or non-ASCII characters.";
                            if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value))
                                return "Invalid email format.";
                            return true;
                        }
                    })} 
                    errTxt={errors.email?.message} gap="0.5vw" placeholder="name@example.com"> EMAIL </TextInput>   
                    
                    <div className="flex">
                        
                        <TextInput {...register("password",{
                            required: "This field is required",
                            validate: (value) => {
                                if (/\s/.test(value)) return "Password must not contain spaces.";
                                if (/[^\x00-\x7F]/.test(value)) return "No accented or non-ASCII characters.";
                                if (value.length < 8) return "Password must be at least 8 characters.";
                                if (!/[a-z]/.test(value)) return "Must include a lowercase letter.";
                                if (!/[A-Z]/.test(value)) return "Must include an uppercase letter.";
                                if (!/\d/.test(value)) return "Must include a number.";
                                if (!/[@$!%*?&_.]/.test(value)) return "Must include a special character (@ $ ! % * ? & _ .)";
                                return true;
                            }
                        })} 
                        errTxt={errors.password?.message} gap="0.5vw" placeholder="" isPassword={true}> PASSWORD </TextInput>
                    </div>



                </header>

                <footer className="">
                    <SubimitDateButton>LOGIN</SubimitDateButton>
                    <p className={styles.footerText}>Dont have an account? <a href="/register" className="text-[hsl(259,100%,65%)] hover:underline">Register</a></p>
                </footer>

            </form>
        </div>
    );

};

export default LoginForm;
