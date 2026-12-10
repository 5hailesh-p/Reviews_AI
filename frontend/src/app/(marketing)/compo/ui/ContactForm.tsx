'use client'

import Btn from "./Btn"
import { useForm } from "react-hook-form"



type FormValues = {
    name: string,
    email: string,
    phone: string,
    subject: string,
    msg: string,
}


export default function ContactForm() {

    const {
        register,
        handleSubmit, 
        formState: { errors,isSubmitting,isSubmitSuccessful }, 

    } = useForm<FormValues>({
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            msg: "",
        }
    })


    const onSubmit = (data: FormValues) => {
        console.log("submit", data)
        console.log(isSubmitting)
        console.log(isSubmitSuccessful) 
    }

    return (
        <>

            <form onSubmit={handleSubmit(onSubmit)}>

                Name : <input    {...register("name", {
                    required: 'Name required',
                    minLength: { value: 3, message: 'Enter FullName' },
                })} />
                <p className="text-destructive">{errors.name?.message}</p>
                <br />
                <br />
                Email : <input  {...register('email', {
                    required: "Email Required ",
                    pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid Email" }
                })} />

                <p className="text-destructive">{errors.email?.message}</p>

                <br />
                <br />
                Phone : <input {...register("phone", {
                    required: "this field is required",
                    minLength: {
                        value: 10,
                        message: "Min Lenght will be 10",
                    },
                    pattern: {
                        value: /^(?:\+91[\s-]?)?[6-9]\d{9}$/,
                        message: 'valid phone number'
                    }
                })} />
                <p className="text-destructive">{errors.phone?.message}</p>
                <br />
                <br />
                Subject : <input   {...register('subject', {
                    required: "this Field is required",
                    minLength: {
                        value: 5,
                        message: 'min length be 5 '
                    }
                })} />

                <br />
                <br />
                Message : <textarea {...register('msg', {
                    required: 'this field is Required ',
                    minLength: {
                        value: 5,
                        message: 'Minimum Lenght be 5 '
                    }
                })}></textarea>
                <p className="text-destructive">{errors.msg?.message}</p>
                <br />
                <br />
                <Btn variant="primary" size="sm" disabled={isSubmitting} >
                    {isSubmitting?'submitting...': 'submit'}
                </Btn>



            </form>

{
    isSubmitSuccessful && <p className="text-green-500">Successfully submeited </p>
}

        </>
    )
}
