import Container from "../ui/Container";
import Button from "../ui/Button";
import logo from "../../assets/logos/logo.png";

function Navbar() {
    return (
        <header>
            <Container className="flex items-center justify-between py-5">

                <img src={logo} alt="CV Pilot" className="w-32" />

                <nav className="hidden font-heading md:flex items-center gap-8 ">
                    <a href="/">Home</a>
                    <a href="#templates">Templates</a>
                    <a href="#footer">Footer</a>
                </nav>

                <Button className="font-heading">Login</Button>

            </Container>
        </header>
    )
}

export default Navbar