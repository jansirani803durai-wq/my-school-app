export function addActivity(title, user = "Admin Elena") {
  const old = JSON.parse(localStorage.getItem("dashboardActivities")) || [];

  const item = {
    id: Date.now(),
    title,
    user,
    time: new Date().toLocaleString(),
  };

  localStorage.setItem(
    "dashboardActivities",
    JSON.stringify([item, ...old].slice(0, 10))
  );

  window.dispatchEvent(new Event("dashboardUpdate"));
}

export function addAlert(title, message, type = "info") {
  const old = JSON.parse(localStorage.getItem("dashboardAlerts")) || [];

  const item = {
    id: Date.now(),
    title,
    message,
    type,
  };

  localStorage.setItem(
    "dashboardAlerts",
    JSON.stringify([item, ...old].slice(0, 10))
  );

  window.dispatchEvent(new Event("dashboardUpdate"));
}

export function addApproval(name, reason, tag = "Leave") {
  const old = JSON.parse(localStorage.getItem("dashboardApprovals")) || [];

  const item = {
    id: Date.now(),
    name,
    reason,
    tag,
  };

  localStorage.setItem(
    "dashboardApprovals",
    JSON.stringify([item, ...old].slice(0, 10))
  );

  window.dispatchEvent(new Event("dashboardUpdate"));
}