export const saveTasks = (tasks) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};
export const loadTasks = () => {
  const raw = localStorage.getItem('tasks');
  return raw ? JSON.parse(raw) : [];
};
