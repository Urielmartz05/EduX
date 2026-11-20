import ThematicBlocksManager from "../../components/ThematicBlocksManager.jsx";
import {
  CreateThematicBlock,
  DeleteThematicBlock,
  GetSubjects,
  UpdateThematicBlock,
} from "../../services/DirectorService.js";

function DirectorSubjectBlocks() {
  return (
    <ThematicBlocksManager
      getSubject={GetSubjects}
      createBlock={CreateThematicBlock}
      updateBlock={UpdateThematicBlock}
      deleteBlock={DeleteThematicBlock}
    />
  );
}

export default DirectorSubjectBlocks;
