import SubjectTasksViewer from "../../components/SubjectTasksViewer.jsx";
import {
  GetSubjects,
  GetTaskSubmissions,
} from "../../services/AdminService.js";

function AdminSubjectTasks() {
  return (
    <SubjectTasksViewer
      getSubject={GetSubjects}
      getTaskSubmissions={GetTaskSubmissions}
    />
  );
}

export default AdminSubjectTasks;
