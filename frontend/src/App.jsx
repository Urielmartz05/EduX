import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import MainLayout from './components/MainLayout.jsx';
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
import TeacherHomework from './pages/teacher/Homework.jsx';
import TeacherReceivedSubmissions from './pages/teacher/ReceivedSubmissions.jsx';
import TeacherHomeworkDetail from './pages/teacher/HomeworkDetail.jsx';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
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
            <Route path="/teacher/homework" element={<TeacherHomework />} />
            <Route path="/teacher/homework/submissions" element={<TeacherReceivedSubmissions />} />
            <Route path="/teacher/homework/:id" element={<TeacherHomeworkDetail />} />

            {/* Shared routes */}
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
