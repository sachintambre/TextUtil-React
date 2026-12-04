import "./Alert.css";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaInfoCircle,
  FaTimes,
} from "react-icons/fa";
const alertConfig = {
  success: {
    icon: FaCheckCircle,
    title: "Success",
  },
  warning: {
    icon: FaExclamationTriangle,
    title: "Warning",
  },
  danger: {
    icon: FaTimesCircle,
    title: "Error",
  },
  info: {
    icon: FaInfoCircle,
    title: "Information",
  },
};
function Alert({ alert, clearAlert, mode = "light" }) {
  if (!alert) return null;
  const type = alertConfig[alert.type] ? alert.type : "info";
  const config = alertConfig[type];
  const Icon = config.icon;
  return (
    <div
      className={`alert-wrapper ${
        mode === "dark" ? "alert-dark" : "alert-light"
      }`}
    >
      <div
        className={`custom-alert alert-${type}`}
        role="alert"
        aria-live="polite"
      >
        <div className="alert-icon">
          <Icon aria-hidden="true" />
        </div>
        <div className="alert-content">
          <strong>{config.title}</strong>
          <span>{alert.msg}</span>
        </div>
        <button
          type="button"
          className="alert-close"
          onClick={clearAlert}
          aria-label="Dismiss notification"
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default Alert;
