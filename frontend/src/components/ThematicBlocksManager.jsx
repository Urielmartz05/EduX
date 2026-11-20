import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useUI } from "../context/UIContext.jsx";
import BannerSvg from "./BannerSvg.jsx";
import "../styles/subjectDetail.css";

function ThematicBlocksManager({
  getSubject,
  createBlock,
  updateBlock,
  deleteBlock,
}) {
  const { id } = useParams();
  const { confirmAction, showToast } = useUI();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [subject, setSubject] = useState(null);
  const [blockForm, setBlockForm] = useState({
    title: "",
    description: "",
    orderIndex: 1,
  });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    orderIndex: 1,
  });

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubject = async () => {
      try {
        const res = await getSubject(id);
        setSubject(res.data);
        const existingCount = res.data?.thematicBlocks?.length || 0;
        setBlockForm((prev) => ({ ...prev, orderIndex: existingCount + 1 }));
      } catch (error) {
        console.error("Error fetching thematic blocks:", error);
      }
    };

    fetchSubject();
  }, [id, getSubject]);

  /* =========================================================
     3. HANDLERS
     ========================================================= */
  const handleCreateBlock = async (e) => {
    e.preventDefault();
    if (!blockForm.title.trim()) return;

    try {
      const res = await createBlock({
        subjectId: Number(id),
        title: blockForm.title.trim(),
        description: blockForm.description.trim(),
        orderIndex: Number(blockForm.orderIndex) || 1,
      });

      const updatedBlocks = [...(subject?.thematicBlocks || []), res.data];
      setSubject((prev) => ({
        ...prev,
        thematicBlocks: updatedBlocks,
      }));
      setBlockForm({
        title: "",
        description: "",
        orderIndex: updatedBlocks.length + 1,
      });
    } catch (error) {
      console.error("Error creating thematic block:", error);
    }
  };

  const startEdit = (block) => {
    setEditingId(block.id);
    setEditForm({
      title: block.title || "",
      description: block.description || "",
      orderIndex: block.orderIndex ?? 1,
    });
  };

  const handleSaveEdit = async (e, blockId) => {
    e.preventDefault();
    if (!editForm.title.trim()) return;

    try {
      const res = await updateBlock(blockId, {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        orderIndex: Number(editForm.orderIndex) || 1,
      });

      setSubject((prev) => ({
        ...prev,
        thematicBlocks: (prev?.thematicBlocks || []).map((b) =>
          b.id === blockId ? res.data : b
        ),
      }));
      setEditingId(null);
    } catch (error) {
      console.error("Error updating thematic block:", error);
    }
  };

  const handleDeleteBlock = async (blockId) => {
    const confirmed = await confirmAction(
      "Are you sure you want to delete this thematic block?"
    );
    if (!confirmed) return;
    try {
      await deleteBlock(blockId);
      setSubject((prev) => ({
        ...prev,
        thematicBlocks: (prev?.thematicBlocks || []).filter(
          (b) => b.id !== blockId
        ),
      }));
      if (editingId === blockId) {
        setEditingId(null);
      }
      showToast("Thematic block deleted.");
    } catch (error) {
      console.error("Error deleting thematic block:", error);
    }
  };

  const sortedBlocks = [...(subject?.thematicBlocks || [])].sort(
    (a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0)
  );
  const allTasks = subject?.tasks || [];
  const unassignedTasks = allTasks.filter((t) => !t.thematicBlockId);
  const [nowMs] = useState(() => Date.now());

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
              {subject?.subjectName || "Subject"} · Thematic Blocks
            </h2>
          </div>
          <p className="director-banner-subtitle">
            Structure the course syllabus into clear units and topics
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      <div className="teacher-workspace-grid">
        <div className="subject-info-card">
          <h3>New Thematic Block</h3>
          <form className="teacher-inline-form" onSubmit={handleCreateBlock}>
            <div className="director-form-row">
              <div className="teacher-form-field" style={{ flex: 1 }}>
                <label>Block Title</label>
                <input
                  type="text"
                  placeholder="e.g. Relational Model"
                  value={blockForm.title}
                  onChange={(e) =>
                    setBlockForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="teacher-form-field" style={{ width: "90px" }}>
                <label>Unit #</label>
                <input
                  type="number"
                  min="1"
                  value={blockForm.orderIndex}
                  onChange={(e) =>
                    setBlockForm((prev) => ({
                      ...prev,
                      orderIndex: e.target.value,
                    }))
                  }
                  required
                />
              </div>
            </div>

            <div className="teacher-form-field">
              <label>Description</label>
              <textarea
                rows="3"
                placeholder="Key topics and learning objectives..."
                value={blockForm.description}
                onChange={(e) =>
                  setBlockForm((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
            </div>

            <button type="submit" className="subject-open-btn">
              Add Block
            </button>
          </form>
        </div>

        <div className="subject-info-card">
          <div className="teacher-section-header">
            <h3>Course Syllabus</h3>
            <span className="teacher-section-badge">
              {sortedBlocks.length}{" "}
              {sortedBlocks.length === 1 ? "unit" : "units"}
            </span>
          </div>

          {sortedBlocks.length > 0 ? (
            <div className="blocks-list">
              {sortedBlocks.map((block) => (
                <div key={block.id} className="block-item-card">
                  {editingId === block.id ? (
                    <form
                      className="teacher-inline-form"
                      onSubmit={(e) => handleSaveEdit(e, block.id)}
                    >
                      <div className="director-form-row">
                        <div className="teacher-form-field" style={{ flex: 1 }}>
                          <label>Block Title</label>
                          <input
                            type="text"
                            value={editForm.title}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                title: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
                        <div
                          className="teacher-form-field"
                          style={{ width: "90px" }}
                        >
                          <label>Unit #</label>
                          <input
                            type="number"
                            min="1"
                            value={editForm.orderIndex}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                orderIndex: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
                      </div>
                      <div className="teacher-form-field">
                        <label>Description</label>
                        <textarea
                          rows="2"
                          value={editForm.description}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              description: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="block-item-actions">
                        <button type="submit" className="subject-open-btn">
                          Save
                        </button>
                        <button
                          type="button"
                          className="block-secondary-btn"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="block-item-header">
                        <div className="block-item-title-group">
                          <span
                            className="block-unit-badge"
                            style={
                              subject?.color
                                ? { backgroundColor: subject.color }
                                : undefined
                            }
                          >
                            Unit {block.orderIndex}
                          </span>
                          <span className="block-item-title">
                            {block.title}
                          </span>
                        </div>
                        <div className="block-item-actions">
                          <button
                            type="button"
                            className="block-secondary-btn"
                            onClick={() => startEdit(block)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="director-danger-btn"
                            onClick={() => handleDeleteBlock(block.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      {block.description && (
                        <p className="block-item-description">
                          {block.description}
                        </p>
                      )}

                      {(() => {
                        const blockTasks = allTasks.filter(
                          (t) => t.thematicBlockId === block.id
                        );
                        if (blockTasks.length === 0) return null;

                        return (
                          <div
                            style={{
                              marginTop: "6px",
                              paddingTop: "10px",
                              borderTop: "1px solid #e2e8f0",
                              display: "flex",
                              flexDirection: "column",
                              gap: "8px",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "0.78rem",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.04em",
                                color: "#64748b",
                              }}
                            >
                              Tasks ({blockTasks.length})
                            </span>
                            {blockTasks.map((task) => {
                              const isPastDue = task.dueDate
                                ? new Date(task.dueDate).getTime() < nowMs
                                : false;
                              return (
                                <div
                                  key={task.id}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: "10px",
                                    padding: "8px 12px",
                                    borderRadius: "8px",
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #e2e8f0",
                                  }}
                                >
                                  <div>
                                    <div className="subject-task-title">
                                      {task.taskName}
                                    </div>
                                    <div className="teacher-student-meta">
                                      {task.dueDate
                                        ? `Due: ${new Date(
                                            task.dueDate
                                          ).toLocaleString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                          })}`
                                        : "No due date"}
                                    </div>
                                  </div>
                                  <span
                                    className={`teacher-status-pill ${
                                      isPastDue ? "is-risk" : "is-passing"
                                    }`}
                                  >
                                    {isPastDue ? "Past Due" : "Upcoming"}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })()}
                    </>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="subject-empty-state">
              No thematic blocks created for this course yet.
            </div>
          )}

          {unassignedTasks.length > 0 && (
            <div
              style={{
                marginTop: "14px",
                paddingTop: "14px",
                borderTop: "1px solid #e2e8f0",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "#64748b",
                }}
              >
                Unassigned Tasks ({unassignedTasks.length})
              </span>
              {unassignedTasks.map((task) => {
                const isPastDue = task.dueDate
                  ? new Date(task.dueDate).getTime() < nowMs
                  : false;
                return (
                  <div
                    key={task.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      backgroundColor: "#f8fafc",
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <div>
                      <div className="subject-task-title">{task.taskName}</div>
                      <div className="teacher-student-meta">
                        {task.dueDate
                          ? `Due: ${new Date(task.dueDate).toLocaleString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}`
                          : "No due date"}
                      </div>
                    </div>
                    <span
                      className={`teacher-status-pill ${
                        isPastDue ? "is-risk" : "is-passing"
                      }`}
                    >
                      {isPastDue ? "Past Due" : "Upcoming"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ThematicBlocksManager;
