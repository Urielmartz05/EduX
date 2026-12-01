import '../styles/sidebar.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaUser, FaClipboardList } from "react-icons/fa";
import { FaSchoolFlag } from "react-icons/fa6";
import { RiUserCommunityLine } from "react-icons/ri";
import { IoIosSettings } from "react-icons/io";
import { useAuth } from '../context/AuthContext.jsx';

function SideBar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    const isTeacher =
        user?.role?.role?.toLowerCase() === 'teacher' ||
        location.pathname.startsWith('/teacher');

    const basePath = isTeacher ? '/teacher' : '';

    return (
        <aside className="app-sidebar">
            <div className="sidebar-user-data">
                <div className="user-data">
                    <span><FaUser /></span>
                    <p>{user ? `${user.firstName} ${user.lastName}` : 'User-Name'}</p>
                </div>
            </div>

            <div className="sidebar-options">
                <ul>
                    <li className={location.pathname === `${basePath}/dashboard` ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate(`${basePath}/dashboard`); }}>
                            <span><FaSchoolFlag /></span> Current Period
                        </a>
                    </li>
                    <li className={location.pathname.startsWith(`${basePath}/subjects`) ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate(`${basePath}/subjects`); }}>
                            <span><RiUserCommunityLine /></span> My Subjects
                        </a>
                    </li>
                    <li className={location.pathname.startsWith(`${basePath}/homework`) ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate(`${basePath}/homework`); }}>
                            <span><FaClipboardList /></span> Homework
                        </a>
                    </li>
                    <li className={location.pathname === '/settings' ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate('/settings'); }}>
                            <span><IoIosSettings /></span> Settings
                        </a>
                    </li>
                </ul>
            </div>
        </aside>
    );
}

export default SideBar;
