import '../styles/header.css'
import { IoIosNotifications } from "react-icons/io";

function Header() {

    return(

        <header>
            <div className="header-logo">

                <h1>SchoolX</h1>

            </div>
            <div className="header-options">
                <p><IoIosNotifications /></p>
            </div>
        </header>
    )
}

export default Header;