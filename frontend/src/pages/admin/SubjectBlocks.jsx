import ThematicBlocksManager from "../../components/ThematicBlocksManager.jsx";
import {
  CreateThematicBlock,
  DeleteThematicBlock,
  GetSubjects,
  UpdateThematicBlock,
} from "../../services/AdminService.js";

function AdminSubjectBlocks() {
  return (
    <ThematicBlocksManager
      getSubject={GetSubjects}
      createBlock={CreateThematicBlock}
      updateBlock={UpdateThematicBlock}
      deleteBlock={DeleteThematicBlock}
    />
  );
}

export default AdminSubjectBlocks;
