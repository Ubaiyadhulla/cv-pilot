import { useState } from "react";
import Container from "./components/ui/Container";
import Input from "./components/ui/Input";
import Button from "./components/ui/Button";

function App() {

    const [name, setName] = useState("");

    return (
        <Container className="py-10">

            <h1 className="font-heading text-4xl font-bold mb-8">
                Input Design System
            </h1>

            <div className="max-w-md space-y-5">

                <Input
                    label="Full Name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <Input
                    label="Email"
                    type="email"
                    placeholder="Enter your email"
                />

                <Input
                    label="Password"
                    type="password"
                    placeholder="Enter password"
                />

                <Input
                    label="Phone Number"
                    type="tel"
                    error="Phone number is required"
                />

                <Input
                    label="Disabled Input"
                    placeholder="Not available"
                    disabled
                />

                <Button className="w-full">
                    Continue
                </Button>

                <p>Entered Name: {name}</p>

            </div>

        </Container>
    )
}

export default App