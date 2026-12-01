import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { UIProvider } from './context/UIContext.jsx';
import MainLayout from './components/MainLayout.jsx';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Settings from './pages/Settings.jsx';

import StudentDashboard from './pages/student/Dashboard.jsx';
import StudentSubjects from './pages/student/Subjects.jsx';
import StudentSubjectDetail from './pages/student/SubjectDetail.jsx';
import StudentHomework from './pages/student/Homework.jsx';
import StudentHomeworkDetail from './pages/student/HomeworkDetail.jsx';

import TeacherDashboard from './pages/teacher/Dashboard.jsx';
import TeacherSubjects from './pages/teacher/Subjects.jsx';
import TeacherSubjectDetail from './pages/teacher/SubjectDetail.jsx';
import TeacherSubjectAssignments from './pages/teacher/SubjectAssignments.jsx';
import TeacherSubjectAnnouncements from './pages/teacher/SubjectAnnouncements.jsx';
import TeacherSubjectStudents from './pages/teacher/SubjectStudents.jsx';
import TeacherSubjectBlocks from './pages/teacher/SubjectBlocks.jsx';
import TeacherSubjectAttendance from './pages/teacher/SubjectAttendance.jsx';
import TeacherHomework from './pages/teacher/Homework.jsx';
import TeacherReceivedSubmissions from './pages/teacher/ReceivedSubmissions.jsx';
import TeacherHomeworkDetail from './pages/teacher/HomeworkDetail.jsx';

import DirectorDashboard from './pages/director/Dashboard.jsx';
import DirectorStudents from './pages/director/Students.jsx';
import DirectorSemesterStudents from './pages/director/SemesterStudents.jsx';
import DirectorStudentDetail from './pages/director/StudentDetail.jsx';
import DirectorStudentSubjectDetail from './pages/director/StudentSubjectDetail.jsx';
import DirectorTeachers from './pages/director/Teachers.jsx';
import DirectorTeacherDetail from './pages/director/TeacherDetail.jsx';
import DirectorSubjects from './pages/director/Subjects.jsx';
import DirectorSemesterSubjects from './pages/director/SemesterSubjects.jsx';
import DirectorSubjectDetail from './pages/director/SubjectDetail.jsx';
import DirectorSubjectSettings from './pages/director/SubjectSettings.jsx';
import DirectorSubjectMembers from './pages/director/SubjectMembers.jsx';
import DirectorSubjectBlocks from './pages/director/SubjectBlocks.jsx';
import DirectorSubjectTasks from './pages/director/SubjectTasks.jsx';

import AdminDashboard from './pages/admin/Dashboard.jsx';
import AdminUsers from './pages/admin/Users.jsx';
import AdminUserCreate from './pages/admin/UserCreate.jsx';
import AdminRoleUsers from './pages/admin/RoleUsers.jsx';
import AdminUserDetail from './pages/admin/UserDetail.jsx';
import AdminMajors from './pages/admin/Majors.jsx';
import AdminMajorDetail from './pages/admin/MajorDetail.jsx';
import AdminMajorSemesterDetail from './pages/admin/MajorSemesterDetail.jsx';
import AdminMajorSemesterStudents from './pages/admin/MajorSemesterStudents.jsx';
import AdminMajorSchedules from './pages/admin/MajorSchedules.jsx';
import AdminSubjectDetail from './pages/admin/SubjectDetail.jsx';
import AdminSubjectSettings from './pages/admin/SubjectSettings.jsx';
import AdminSubjectMembers from './pages/admin/SubjectMembers.jsx';
import AdminSubjectBlocks from './pages/admin/SubjectBlocks.jsx';
import AdminSubjectTasks from './pages/admin/SubjectTasks.jsx';

function App() {
  return (
    <AuthProvider>
      <UIProvider>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route element={<MainLayout />}>
            {/* Student routes */}
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/subjects" element={<StudentSubjects />} />
            <Route path="/subjects/:id" element={<StudentSubjectDetail />} />
            <Route path="/homework" element={<StudentHomework />} />
            <Route path="/homework/:id" element={<StudentHomeworkDetail />} />

            {/* Teacher routes */}
            <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
            <Route path="/teacher/subjects" element={<TeacherSubjects />} />
            <Route path="/teacher/subjects/:id" element={<TeacherSubjectDetail />} />
            <Route path="/teacher/subjects/:id/assignments" element={<TeacherSubjectAssignments />} />
            <Route path="/teacher/subjects/:id/announcements" element={<TeacherSubjectAnnouncements />} />
            <Route path="/teacher/subjects/:id/students" element={<TeacherSubjectStudents />} />
            <Route path="/teacher/subjects/:id/blocks" element={<TeacherSubjectBlocks />} />
            <Route path="/teacher/subjects/:id/attendance" element={<TeacherSubjectAttendance />} />
            <Route path="/teacher/homework" element={<TeacherHomework />} />
            <Route path="/teacher/homework/submissions" element={<TeacherReceivedSubmissions />} />
            <Route path="/teacher/homework/:id" element={<TeacherHomeworkDetail />} />

            {/* Director routes */}
            <Route path="/director/dashboard" element={<DirectorDashboard />} />
            <Route path="/director/students" element={<DirectorStudents />} />
            <Route path="/director/students/semester/:semester" element={<DirectorSemesterStudents />} />
            <Route path="/director/students/:id" element={<DirectorStudentDetail />} />
            <Route path="/director/students/:id/subjects/:subjectId" element={<DirectorStudentSubjectDetail />} />
            <Route path="/director/teachers" element={<DirectorTeachers />} />
            <Route path="/director/teachers/:id" element={<DirectorTeacherDetail />} />
            <Route path="/director/subjects" element={<DirectorSubjects />} />
            <Route path="/director/subjects/semester/:semester" element={<DirectorSemesterSubjects />} />
            <Route path="/director/subjects/:id" element={<DirectorSubjectDetail />} />
            <Route path="/director/subjects/:id/settings" element={<DirectorSubjectSettings />} />
            <Route path="/director/subjects/:id/members" element={<DirectorSubjectMembers />} />
            <Route path="/director/subjects/:id/blocks" element={<DirectorSubjectBlocks />} />
            <Route path="/director/subjects/:id/tasks" element={<DirectorSubjectTasks />} />

            {/* Admin routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/users/new" element={<AdminUserCreate />} />
            <Route path="/admin/users/role/:role" element={<AdminRoleUsers />} />
            <Route path="/admin/users/:id" element={<AdminUserDetail />} />
            <Route path="/admin/majors" element={<AdminMajors />} />
            <Route path="/admin/majors/:id" element={<AdminMajorDetail />} />
            <Route path="/admin/majors/:id/semesters/:semester" element={<AdminMajorSemesterDetail />} />
            <Route path="/admin/majors/:id/semesters/:semester/students" element={<AdminMajorSemesterStudents />} />
            <Route path="/admin/majors/:id/schedules" element={<AdminMajorSchedules />} />
            <Route path="/admin/majors/:id/semesters/:semester/schedules" element={<AdminMajorSchedules />} />
            <Route path="/admin/subjects/:id" element={<AdminSubjectDetail />} />
            <Route path="/admin/subjects/:id/settings" element={<AdminSubjectSettings />} />
            <Route path="/admin/subjects/:id/members" element={<AdminSubjectMembers />} />
            <Route path="/admin/subjects/:id/blocks" element={<AdminSubjectBlocks />} />
            <Route path="/admin/subjects/:id/tasks" element={<AdminSubjectTasks />} />

            {/* Shared routes */}
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
        </BrowserRouter>
      </UIProvider>
    </AuthProvider>
  );
}

export default App;
