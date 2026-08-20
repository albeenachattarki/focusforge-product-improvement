export default function ProgressWidget({ tasks }) {
  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const nextTask = tasks.find((task) => !task.completed);

  return (
    <section className="progress-widget" aria-labelledby="progress-title">
      <div className="progress-widget-header">
        <div>
          <p className="widget-eyebrow">TODAY'S FOCUS</p>
          <h2 id="progress-title">Progress tracker</h2>
        </div>
        <span className="progress-percent" aria-label={`${progress}% complete`}>
          {progress}%
        </span>
      </div>

      <div className="progress-track" aria-hidden="true">
        <div className="progress-value" style={{ width: `${progress}%` }} />
      </div>

      <p className="progress-summary">
        {totalCount === 0
          ? "Add your first task to start a focused work session."
          : `${completedCount} of ${totalCount} ${totalCount === 1 ? "task" : "tasks"} complete`}
      </p>

      {nextTask ? (
        <div className="next-task">
          <span className="next-task-label">NEXT UP</span>
          <strong>{nextTask.title}</strong>
          <p>Complete this task to keep your momentum going.</p>
        </div>
      ) : totalCount > 0 ? (
        <div className="next-task complete-state">
          <span className="next-task-label">ALL CLEAR</span>
          <strong>Everything is complete.</strong>
          <p>Nice work. Add another task when you are ready.</p>
        </div>
      ) : null}
    </section>
  );
}
