import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaUserPlus,
  FaUserShield,
  FaUserTie,
} from "react-icons/fa";
import { GetUsers } from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await GetUsers();
        setUsers(res.data || []);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };

    fetchUsers();
  }, []);

  const countByRole = (roleName) =>
    users.filter((u) => u.role?.role?.toLowerCase() === roleName).length;

  const cards = [
    {
      title: "Create New User",
      description:
        "Register a new student, teacher, director, or admin account.",
      meta: "New account",
      path: "/admin/users/new",
      icon: <FaUserPlus />,
      color: "#3b82f6",
    },
    {
      title: "Students",
      description: "Browse, edit personal data, or remove student accounts.",
      meta: `${countByRole("student")} accounts`,
      path: "/admin/users/role/student",
      icon: <FaUserGraduate />,
      color: "#10b981",
    },
    {
      title: "Teachers",
      description: "Browse, edit personal data, or remove teacher accounts.",
      meta: `${countByRole("teacher")} accounts`,
      path: "/admin/users/role/teacher",
      icon: <FaChalkboardTeacher />,
      color: "#8b5cf6",
    },
    {
      title: "Directors",
      description: "Browse, edit personal data, or remove director accounts.",
      meta: `${countByRole("director")} accounts`,
      path: "/admin/users/role/director",
      icon: <FaUserTie />,
      color: "#f59e0b",
    },
    {
      title: "Admins",
      description: "Browse, edit personal data, or remove admin accounts.",
      meta: `${countByRole("admin")} accounts`,
      path: "/admin/users/role/admin",
      icon: <FaUserShield />,
      color: "#ef4444",
    },
  ];

  return (
    <>
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">Users Management</h2>
          </div>
          <p className="director-banner-subtitle">
            Select a category to manage accounts or create a new user
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      <div className="teacher-section-cards">
        {cards.map((card) => (
          <div
            key={card.title}
            className="teacher-section-card"
            onClick={() => navigate(card.path)}
          >
            <span
              className="teacher-section-card-icon"
              style={{ color: card.color }}
            >
              {card.icon}
            </span>
            <div className="teacher-section-card-body">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
            <div className="teacher-section-card-footer">
              <span>{card.meta}</span>
              <span>Open</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default AdminUsers;
