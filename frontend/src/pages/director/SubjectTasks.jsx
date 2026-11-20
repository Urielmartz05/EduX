import SubjectTasksViewer from "../../components/SubjectTasksViewer.jsx";
import {
  GetSubjects,
  GetTaskSubmissions,
} from "../../services/DirectorService.js";

function DirectorSubjectTasks() {
  return (
    <SubjectTasksViewer
      getSubject={GetSubjects}
      getTaskSubmissions={GetTaskSubmissions}
    />
  );
}

export default DirectorSubjectTasks;
