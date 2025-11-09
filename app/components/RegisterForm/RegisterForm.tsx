/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import  type { FormInput, IFormProps } from './RegisterForm_types';
import TextInput from '../TextInput/TextInput' 
import SubimitDateButton from '../SubimitFormButton/SubimitFormButton'
import styles from '../../styles/Form/Form.module.css'

const RegisterForm: React.FC<IFormProps> = ({ onSubmit }) => {

    const {
        register,
        handleSubmit,
        getValues,
        watch,
        formState: { errors },
    } = useForm<FormInput>();
        

    const submitHandler: SubmitHandler<FormInput> = (data) => {
        onSubmit(data);
    };

    const emailValue = watch("email", "");
    const usernameValue = watch("name", "");
    const passwordValue = watch("password", "");

    // --- EMAIL VALIDATION ---
    const emailValidations = {
        format: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(emailValue),
        noSpaces: !/\s/.test(emailValue),
        ascii: !/[^\x00-\x7F]/.test(emailValue),
    };

    // --- USERNAME VALIDATION ---
    const usernameValidations = {
        length: usernameValue.length >= 3 && usernameValue.length <= 20,
        format: /^[A-Za-z0-9._-]*$/.test(usernameValue),
        noSpaces: !/\s/.test(usernameValue),
        ascii: !/[^\x00-\x7F]/.test(usernameValue),
    };

    const validations = {
        minLength: passwordValue.length >= 8,
        lower: /[a-z]/.test(passwordValue),
        upper: /[A-Z]/.test(passwordValue),
        number: /\d/.test(passwordValue),
        special: /[@$!%*?&_.]/.test(passwordValue),
    };

    return (

        <div className="flex flex-col gap-[2vh]">
            <header>

                <h1 className={styles.loginTxt}> REGISTER </h1>
                
            </header>

            <form onSubmit={handleSubmit(submitHandler)} className={styles.form}>
                <header className={styles.header}> 

                    <TextInput {...register("name",{
                        required: "This field is required",
                        pattern: { value: /^[A-Za-z0-9._-]{3,20}$/, message: "Invalid Username" },
                        validate: (value) => {
                            if (/\s/.test(value)) return "Username must not contain spaces.";
                            if (/[^\x00-\x7F]/.test(value)) return "No accented or non-ASCII characters.";
                            if (value.length < 3 || value.length > 20)
                                return "Username must be 3–20 characters long.";
                            if (!/^[A-Za-z0-9._-]+$/.test(value))
                                return "Only letters, numbers, '.', '-' or '_' allowed.";
                            return true;
                        }
                    })} 
                    errTxt={errors.name?.message} gap="0.5vw" placeholder="name"> NAME </TextInput>  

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
                    <SubimitDateButton>REGISTER</SubimitDateButton>
                    <p className={styles.footerText}>Alredy have an account? <a href="/ " className="text-[hsl(259,100%,65%)] hover:underline">LOGIN</a></p>
                </footer>

            </form>
        </div>
    );

};

export default RegisterForm;
