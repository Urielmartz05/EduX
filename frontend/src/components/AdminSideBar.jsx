import '../styles/sidebar.css';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    FaUniversity,
    FaUser,
    FaUsers,
} from "react-icons/fa";
import { FaSchoolFlag } from "react-icons/fa6";
import { IoIosSettings } from "react-icons/io";
import { useAuth } from '../context/AuthContext.jsx';

function AdminSideBar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <aside className="app-sidebar">
            <div className="sidebar-user-data">
                <div className="user-data">
                    <span><FaUser /></span>
                    <p>{user ? `${user.firstName} ${user.lastName}` : 'Admin'}</p>
                </div>
            </div>

            <div className="sidebar-options">
                <ul>
                    <li className={location.pathname === '/admin/dashboard' ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate('/admin/dashboard'); }}>
                            <span><FaSchoolFlag /></span> Dashboard
                        </a>
                    </li>
                    <li className={location.pathname.startsWith('/admin/users') ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate('/admin/users'); }}>
                            <span><FaUsers /></span> Users
                        </a>
                    </li>
                    <li className={location.pathname.startsWith('/admin/majors') || location.pathname.startsWith('/admin/subjects') ? 'option active' : 'option'}>
                        <a href="" onClick={(e) => { e.preventDefault(); navigate('/admin/majors'); }}>
                            <span><FaUniversity /></span> Majors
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

export default AdminSideBar;
