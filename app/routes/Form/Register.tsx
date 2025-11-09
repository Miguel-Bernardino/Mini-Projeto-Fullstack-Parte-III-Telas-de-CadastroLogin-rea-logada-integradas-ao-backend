import type { Route } from "../../+types/root";
import { useState } from 'react'
import type { FormInput } from '../../components/RegisterForm/RegisterForm_types'
import styles from '../../styles/MainStyle.module.css'
import RegisterForm from "~/components/RegisterForm/RegisterForm";
import { login as saveAuthData } from '~/lib/auth'
import Loader from "~/components/Loader/Loader";
import { showSuccess, showError } from '~/lib/notifications';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  
  const [loading, setLoading] = useState(false);

  const BASEURL = import.meta.env.VITE_BASE_URL ?? (typeof window !== "undefined" ? window.location.origin : "http://localhost");

  const handleFormSubmit = async (data: FormInput) => {
    const controller = new AbortController();
    try {

        setLoading(true);
        const resp = await fetch(`${BASEURL}/api/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
            signal: controller.signal,
        });

        const ct = resp.headers.get("content-type") ?? "";
        const body = ct.includes("application/json") ? await resp.json() : await resp.text();
        const message = typeof body === "string" ? body : (body?.message ?? "Registration successful");

        if(resp.ok && body?.user.token) {

            console.log("Registration successful");
            // Save token and user data
            saveAuthData(body.user.token, body.user);
            
            // Show success message
            showSuccess(message);
            
            // Redirect to dashboard or home page
            setTimeout(() => {
                if (typeof window !== "undefined") {
                    window.location.href = "/";
                }
            }, 1000);
            
        }

        else {

            console.log("Registration failed");
            showError(message);
        }

    } catch (err: any) {
        if (err.name === "AbortError") {
            console.log("Request was aborted");
        } else {

            console.error("Registration error:", err);
            showError(err.message ?? "An unexpected error occurred");
        }
    } finally {
        setLoading(false);
    }

  };

  return (
    <div 
      className='min-h-[100%] flex justify-center items-center'>
      <div 
        id={styles["container"]} 
        className='bg-contain rounded-[8%] bg-white shadow-xl'
      >
        <RegisterForm onSubmit={handleFormSubmit}/>
        {loading && (
            <Loader />
        )}
      </div>
    </div>
  );
}
