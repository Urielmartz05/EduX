import { createContext, useCallback, useContext, useState } from "react";

const UIContext = createContext();

export function UIProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const confirmAction = useCallback((message, title = "Confirm Action") => {
    return new Promise((resolve) => {
      setConfirmState({ title, message, resolve });
    });
  }, []);

  const handleConfirmChoice = (accepted) => {
    if (confirmState?.resolve) {
      confirmState.resolve(accepted);
    }
    setConfirmState(null);
  };

  return (
    <UIContext.Provider value={{ showToast, confirmAction }}>
      {children}

      {toasts.length > 0 && (
        <div className="ui-toast-stack">
          {toasts.map((t) => (
            <div key={t.id} className={`ui-toast is-${t.type}`}>
              {t.message}
            </div>
          ))}
        </div>
      )}

      {confirmState && (
        <div
          className="ui-modal-backdrop"
          onClick={() => handleConfirmChoice(false)}
        >
          <div
            className="ui-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>{confirmState.title}</h3>
            <p>{confirmState.message}</p>
            <div className="ui-modal-actions">
              <button
                type="button"
                className="ui-modal-cancel"
                onClick={() => handleConfirmChoice(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="ui-modal-confirm"
                onClick={() => handleConfirmChoice(true)}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </UIContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useUI = () => useContext(UIContext);
