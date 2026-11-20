import ThematicBlocksManager from "../../components/ThematicBlocksManager.jsx";
import {
  CreateThematicBlock,
  DeleteThematicBlock,
  GetSubjects,
  UpdateThematicBlock,
} from "../../services/TeacherService.js";

function TeacherSubjectBlocks() {
  return (
    <ThematicBlocksManager
      getSubject={GetSubjects}
      createBlock={CreateThematicBlock}
      updateBlock={UpdateThematicBlock}
      deleteBlock={DeleteThematicBlock}
    />
  );
}

export default TeacherSubjectBlocks;
