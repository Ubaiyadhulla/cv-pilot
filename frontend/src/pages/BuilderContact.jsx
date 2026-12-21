import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useNavigate, useLocation } from "react-router";

import { FiArrowRight } from "react-icons/fi";

import Input from "../components/ui/Input";

import useResumeStore from "../store/resumeStore";

import {
    personalDetailsSchema
} from "../validations/resumeSchema";


function BuilderContact() {

    const navigate = useNavigate();

    const { search } = useLocation();


    // Zustand store

    const personalDetails = useResumeStore(
        (state) => state.personalDetails
    );

    const setPersonalDetails = useResumeStore(
        (state) => state.setPersonalDetails
    );


    // React Hook Form

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({

        resolver: zodResolver(personalDetailsSchema),

        defaultValues: personalDetails,

        mode: "onBlur",

        reValidateMode: "onChange"

    });


    // Connect input changes with Zustand

    const registerField = (fieldName) => {

        return register(fieldName, {

            onChange: (event) => {

                setPersonalDetails({
                    [fieldName]: event.target.value
                });

            }

        });

    };


    // Successful form submission

    const onSubmit = (data) => {

        setPersonalDetails(data);

        navigate({
            pathname: "/builder/experience",
            search: search
        });

    };


    return (

        <div className="bg-surface rounded-card p-5 md:p-8">

            {/* Heading */}

            <div className="mb-8">

                <h1 className="font-heading text-3xl font-bold text-ink">
                    Personal Details
                </h1>

                <p className="font-body text-muted mt-2">
                    Add your contact information so employers
                    can reach you.
                </p>

            </div>


            {/* Personal details form */}

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                noValidate
            >

                {/* Full name */}

                <Input
                    label="Full Name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    error={errors.fullName?.message}
                    {...registerField("fullName")}
                />


                {/* Professional title */}

                <Input
                    label="Professional Title"
                    placeholder="Full Stack Developer"
                    autoComplete="organization-title"
                    required
                    error={errors.jobTitle?.message}
                    {...registerField("jobTitle")}
                />


                {/* Email and phone */}

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="name@example.com"
                        autoComplete="email"
                        required
                        error={errors.email?.message}
                        {...registerField("email")}
                    />

                    <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                        required
                        error={errors.phone?.message}
                        {...registerField("phone")}
                    />

                </div>


                {/* Location */}

                <Input
                    label="Location"
                    placeholder="Chennai, India"
                    autoComplete="address-level2"
                    error={errors.location?.message}
                    {...registerField("location")}
                />


                {/* LinkedIn */}

                <Input
                    label="LinkedIn Profile"
                    type="url"
                    placeholder="https://linkedin.com/in/username"
                    error={errors.linkedin?.message}
                    {...registerField("linkedin")}
                />


                {/* Portfolio */}

                <Input
                    label="Portfolio Website"
                    type="url"
                    placeholder="https://yourwebsite.com"
                    error={errors.portfolio?.message}
                    {...registerField("portfolio")}
                />


                {/* Divider */}

                <hr className="border-line" />


                {/* Navigation */}

                <div className="flex justify-end">

                    <button
                        type="submit"
                        className="
                            flex items-center gap-3
                            bg-primary
                            hover:bg-primary-hover
                            text-white
                            font-body font-medium
                            px-7 py-3
                            rounded-button
                            transition-colors duration-200
                        "
                    >

                        Next

                        <FiArrowRight
                            size={18}
                            aria-hidden="true"
                        />

                    </button>

                </div>

            </form>

        </div>

    );

}

export default BuilderContact;