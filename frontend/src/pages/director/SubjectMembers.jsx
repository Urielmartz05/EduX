import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import {
  CreateStudentSubject,
  CreateTeacherSubject,
  DeleteStudentSubject,
  DeleteTeacherSubject,
  GetStudentSubjects,
  GetStudents,
  GetSubjects,
  GetTeachers,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function getInitials(firstName, lastName, fallback) {
  const letters = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  return letters || fallback;
}

function DirectorSubjectMembers() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { confirmAction, showToast } = useUI();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [subject, setSubject] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [selectedTeacherId, setSelectedTeacherId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [enrollPeriod, setEnrollPeriod] = useState("2026-1");

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const [subRes, teachRes, studRes, ssRes] = await Promise.all([
          GetSubjects(id),
          GetTeachers(),
          GetStudents(),
          GetStudentSubjects(),
        ]);

        setSubject(subRes.data);
        setTeachers(teachRes.data || []);
        setStudents(studRes.data || []);
        setEnrollments(
          (ssRes.data || []).filter((ss) => ss.subjectId === Number(id))
        );
      } catch (error) {
        console.error("Error fetching subject members:", error);
      }
    };

    fetchData();
  }, [id]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleAssignTeacher = async (e) => {
    e.preventDefault();
    if (!selectedTeacherId) return;

    try {
      const res = await CreateTeacherSubject({
        teacherId: Number(selectedTeacherId),
        subjectId: Number(id),
      });
      setSubject((prev) => ({
        ...prev,
        teacherSubjects: [...(prev?.teacherSubjects || []), res.data],
      }));
      setSelectedTeacherId("");
    } catch (error) {
      console.error("Error assigning teacher:", error);
    }
  };

  const handleUnassignTeacher = async (teacherSubjectId) => {
    const confirmed = await confirmAction(
      "Are you sure you want to remove this teacher from the subject?"
    );
    if (!confirmed) return;
    try {
      await DeleteTeacherSubject(teacherSubjectId);
      setSubject((prev) => ({
        ...prev,
        teacherSubjects: (prev?.teacherSubjects || []).filter(
          (ts) => ts.id !== teacherSubjectId
        ),
      }));
      showToast("Teacher removed.");
    } catch (error) {
      console.error("Error removing teacher assignment:", error);
    }
  };

  const handleRemoveStudent = async (studentSubjectId) => {
    const confirmed = await confirmAction(
      "Are you sure you want to remove this student from the subject?"
    );
    if (!confirmed) return;
    try {
      await DeleteStudentSubject(studentSubjectId);
      setEnrollments((prev) => prev.filter((ss) => ss.id !== studentSubjectId));
      showToast("Student removed.");
    } catch (error) {
      console.error("Error removing student from subject:", error);
    }
  };

  const assignedTeacherLinks = subject?.teacherSubjects || [];
  const assignedTeacherIds = assignedTeacherLinks.map((ts) => ts.teacherId);
  const availableTeachers = teachers.filter(
    (t) => !assignedTeacherIds.includes(t.id)
  );

  const memberRows = [
    ...assignedTeacherLinks.map((ts) => {
      const teacher = teachers.find((t) => t.id === ts.teacherId);
      return {
        key: `teacher-${ts.id}`,
        role: "Teacher",
        name: teacher?.user
          ? `${teacher.user.firstName} ${teacher.user.lastName}`
          : `Teacher #${ts.teacherId}`,
        email: teacher?.user?.email || "",
        initials: getInitials(
          teacher?.user?.firstName,
          teacher?.user?.lastName,
          "T"
        ),
        teacherSubjectId: ts.id,
        targetPath: `/director/teachers/${ts.teacherId}`,
      };
    }),
    ...enrollments.map((ss) => {
      const student = students.find((s) => s.id === ss.studentId);
      return {
        key: `student-${ss.id}`,
        role: "Student",
        name: student?.user
          ? `${student.user.firstName} ${student.user.lastName}`
          : `Student #${ss.studentId}`,
        email: student?.user?.email || "",
        initials: getInitials(
          student?.user?.firstName,
          student?.user?.lastName,
          "S"
        ),
        studentSubjectId: ss.id,
        targetPath: `/director/students/${ss.studentId}`,
      };
    }),
  ];

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      <div
        className="subject-detail-banner"
        style={
          subject?.color
            ? { borderLeft: `6px solid ${subject.color}` }
            : undefined
        }
      >
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">
              {subject?.subjectName || "Subject"} · Members
            </h2>
          </div>
          <p className="director-banner-subtitle">
            Manage teachers and students in this course
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {availableTeachers.length > 0 && (
        <div className="subject-info-card">
          <h3>Assign Teacher</h3>
          <form className="director-inline-bar" onSubmit={handleAssignTeacher}>
            <select
              className="director-select"
              value={selectedTeacherId}
              onChange={(e) => setSelectedTeacherId(e.target.value)}
              required
            >
              <option value="">Select a teacher to assign...</option>
              {availableTeachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.user
                    ? `${t.user.firstName} ${t.user.lastName}`
                    : `Teacher #${t.id}`}
                </option>
              ))}
            </select>
            <button type="submit" className="subject-open-btn">
              Assign Teacher
            </button>
          </form>
        </div>
      )}

      {students.filter((s) => !enrollments.some((en) => en.studentId === s.id))
        .length > 0 && (
        <div className="subject-info-card">
          <h3>Enroll Student</h3>
          <form
            className="director-inline-bar"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!selectedStudentId) return;
              try {
                const res = await CreateStudentSubject({
                  studentId: Number(selectedStudentId),
                  subjectId: Number(id),
                  period: enrollPeriod.trim() || "2026-1",
                });
                setEnrollments((prev) => [...prev, res.data]);
                setSelectedStudentId("");
                showToast("Student enrolled.");
              } catch (err) {
                console.error("Error enrolling student:", err);
                showToast(err.message || "Error enrolling student.", "error");
              }
            }}
          >
            <select
              className="director-select"
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              required
            >
              <option value="">Select a student to enroll...</option>
              {students
                .filter((s) => !enrollments.some((en) => en.studentId === s.id))
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.user
                      ? `${s.user.firstName} ${s.user.lastName} (Sem ${s.semester})`
                      : `Student #${s.id}`}
                  </option>
                ))}
            </select>
            <input
              type="text"
              className="director-input"
              style={{ maxWidth: "140px" }}
              placeholder="Period"
              value={enrollPeriod}
              onChange={(e) => setEnrollPeriod(e.target.value)}
            />
            <button type="submit" className="subject-open-btn">
              Enroll Student
            </button>
          </form>
        </div>
      )}

      <div className="subject-table-container">
        {memberRows.length > 0 ? (
          <table className="subject-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {memberRows.map((member) => (
                <tr key={member.key}>
                  <td>
                    <div className="teacher-student-cell">
                      <span className="teacher-student-avatar">
                        {member.initials}
                      </span>
                      <div>
                        <div className="subject-task-title">{member.name}</div>
                        {member.email && (
                          <div className="teacher-student-meta">
                            {member.email}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`teacher-status-pill ${
                        member.role === "Teacher"
                          ? "is-passing"
                          : "is-progress"
                      }`}
                    >
                      {member.role}
                    </span>
                  </td>
                  <td className="subject-task-action">
                    <div className="director-inline-bar" style={{ justifyContent: "flex-end" }}>
                      <button
                        type="button"
                        className="director-danger-btn"
                        onClick={() =>
                          member.role === "Teacher"
                            ? handleUnassignTeacher(member.teacherSubjectId)
                            : handleRemoveStudent(member.studentSubjectId)
                        }
                      >
                        Remove
                      </button>
                      <button
                        type="button"
                        className="subject-open-btn"
                        onClick={() => navigate(member.targetPath)}
                      >
                        Open
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="subject-empty-state">
            No teachers or students registered for this subject yet.
          </div>
        )}
      </div>
    </>
  );
}

export default DirectorSubjectMembers;
