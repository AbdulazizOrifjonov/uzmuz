export default function Toast({ toast }) {
  return (
    <div className={`toast${toast.visible ? " show" : ""}`}>
      <span className="toast-dot"></span>
      <span>{toast.message}</span>
    </div>
  );
}
