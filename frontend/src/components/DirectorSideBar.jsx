import '../styles/sidebar.css';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    FaBookOpen,
    FaChalkboardTeacher,
    FaUser,
    FaUserGraduate,
} from "react-icons/fa";
import { FaSchoolFlag } from "react-icons/fa6";
import { IoIosSettings } from "react-icons/io";
import { useAuth } from '../context/AuthContext.jsx';

function DirectorSideBar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <aside className="app-sidebar">
            <div className="sidebar-user-data">
                <div className="user-data">
                    <span><FaUser /></span>
                    <p>{user ? `${user.firstName} ${user.lastName}` : 'Director'}</p>
                </div>
            </div>

            <div className="sidebar-options">
                <ul>
                    <li className={location.pathname === '/director/dashboard' ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate('/director/dashboard'); }}>
                            <span><FaSchoolFlag /></span> Dashboard
                        </a>
                    </li>
                    <li className={location.pathname.startsWith('/director/students') ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate('/director/students'); }}>
                            <span><FaUserGraduate /></span> Students
                        </a>
                    </li>
                    <li className={location.pathname.startsWith('/director/teachers') ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate('/director/teachers'); }}>
                            <span><FaChalkboardTeacher /></span> Teachers
                        </a>
                    </li>
                    <li className={location.pathname.startsWith('/director/subjects') ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate('/director/subjects'); }}>
                            <span><FaBookOpen /></span> Subjects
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

export default DirectorSideBar;
