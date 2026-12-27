
import { useState } from "react"

const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
}

const fields = [
    { name: "firstName", label: "First Name", type: "text" },
    { name: "lastName", label: "Last Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "password", label: "Password", type: "password" },
    { name: "confirmPassword", label: "Confirm Password", type: "password" },
    { name: "age", label: "Age", type: "number" },
]

// Returns an object holding an error message for each invalid field
function validate(values) {
    const errors = {}

    if (!values.firstName.trim()) errors.firstName = "First name is required"
    if (!values.lastName.trim()) errors.lastName = "Last name is required"

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = "Enter a valid email address"
    }

    if (values.password.length < 8) {
        errors.password = "Password must be at least 8 characters"
    }

    if (!values.confirmPassword) {
        errors.confirmPassword = "Please confirm your password"
    } else if (values.confirmPassword !== values.password) {
        errors.confirmPassword = "Passwords do not match"
    }

    if (Number(values.age) < 18) errors.age = "You must be at least 18"

    return errors
}

export default function Day5() {
    const [values, setValues] = useState(initialValues)
    const [touched, setTouched] = useState({})
    const [submitAttempted, setSubmitAttempted] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    // Calculated on every render, so no extra state is needed
    const errors = validate(values)
    const isValid = Object.keys(errors).length === 0

    function handleChange(e) {
        const { name, value } = e.target
        setValues((prev) => ({ ...prev, [name]: value }))
    }

    function handleBlur(e) {
        const { name } = e.target
        setTouched((prev) => ({ ...prev, [name]: true }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        setSubmitAttempted(true)
        if (isValid) setIsSubmitted(true)
    }

    if (isSubmitted) {
        return (
            <div>
                <p>Your account has been successfully created</p>
            </div>
        )
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-2 items-center">
            {fields.map(({ name, label, type }) => {
                const showError = (touched[name] || submitAttempted) && errors[name]

                return (
                    <div key={name} className="flex flex-col">
                        <label htmlFor={name}>{label}</label>
                        <input
                            id={name}
                            name={name}
                            type={type}
                            value={values[name]}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className="border-2 border-black"
                        />
                        {showError && <p className="text-red-600 text-sm">{errors[name]}</p>}
                    </div>
                )
            })}

            {/* A disabled button ignores clicks, so the wrapper catches them */}
            <div onClick={() => setSubmitAttempted(true)} className="mt-3">
                <button
                    type="submit"
                    disabled={!isValid}
                    className="bg-orange-500 rounded px-2 py-1 disabled:opacity-50 disabled:pointer-events-none"
                >
                    Submit
                </button>
            </div>
        </form>
    )
}
