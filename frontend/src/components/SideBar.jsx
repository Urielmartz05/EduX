import '../styles/sidebar.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaUser, FaClipboardList } from "react-icons/fa";
import { FaSchoolFlag } from "react-icons/fa6";
import { RiUserCommunityLine } from "react-icons/ri";
import { IoIosSettings } from "react-icons/io";

function SideBar() {
    const location = useLocation();
    const navigate = useNavigate();

    return (

        <aside>

            <div className="sidebar-user-data">

                <div className="user-data">
                    <span><FaUser /></span>
                    <p>User-Name</p>
                </div>

            </div>

            <div className="sidebar-options">

                    <ul>
                    <li className={location.pathname === '/dashboard' ? 'option active' : 'option'}><a href="" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }}><span><FaSchoolFlag /></span> Current Period</a></li>
                    <li className={location.pathname === '/subjects' ? 'option active' : 'option'}><a href="" onClick={(e) => { e.preventDefault(); navigate('/subjects'); }}><span><RiUserCommunityLine /></span> My Subjects</a></li>
                    <li className={location.pathname === '/homework' ? 'option active' : 'option'}><a href="" onClick={(e) => { e.preventDefault(); navigate('/homework'); }}><span><FaClipboardList /></span> Homework</a></li>
                    <li className={location.pathname === '/settings' ? 'option active' : 'option'}><a href="" onClick={(e) => { e.preventDefault(); navigate('/settings'); }}><span><IoIosSettings /></span> Settings</a></li>
                </ul>

            </div>

        </aside>
    )
}

export default SideBar;