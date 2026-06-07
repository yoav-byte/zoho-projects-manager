import type { ZohoProject } from "@/lib/zoho";

const STATUS_STYLES: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  archived: "bg-gray-100 text-gray-600",
  template: "bg-purple-100 text-purple-700",
};

function formatDate(ms?: number) {
  if (!ms) return "—";
  return new Date(ms).toLocaleDateString("he-IL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export default function ProjectCard({ project }: { project: ZohoProject }) {
  const statusStyle = STATUS_STYLES[project.status] ?? "bg-blue-100 text-blue-700";
  const totalTasks = (project.task_count?.open ?? 0) + (project.task_count?.closed ?? 0);
  const openTasks = project.task_count?.open ?? 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-semibold text-gray-900 leading-snug">{project.name}</h2>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${statusStyle}`}>
          {project.status}
        </span>
      </div>

      {project.description && (
        <p className="text-sm text-gray-500 line-clamp-2">{project.description}</p>
      )}

      <div className="flex flex-col gap-1">
        <div className="flex justify-between text-xs text-gray-400">
          <span>התקדמות</span>
          <span>{project.percent ?? 0}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-1.5">
          <div
            className="bg-blue-500 h-1.5 rounded-full transition-all"
            style={{ width: `${project.percent ?? 0}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
        <div>
          <span className="font-medium text-gray-700">{openTasks}</span> משימות פתוחות
        </div>
        <div>
          <span className="font-medium text-gray-700">{totalTasks}</span> סה"כ משימות
        </div>
        <div>
          <span className="font-medium text-gray-700">{project.bug_count?.open ?? 0}</span> באגים פתוחים
        </div>
        <div>בעלים: {project.owner_name ?? "—"}</div>
      </div>

      <div className="border-t border-gray-100 pt-2 flex justify-between text-xs text-gray-400">
        <span>נוצר: {formatDate(project.created_date_long)}</span>
        {project.end_date_long && <span>יעד: {formatDate(project.end_date_long)}</span>}
      </div>

      <a
        href={project.link?.self?.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto text-center text-xs text-blue-600 hover:text-blue-800 font-medium border border-blue-200 rounded-lg py-1.5 hover:bg-blue-50 transition-colors"
      >
        פתח ב-Zoho Projects ↗
      </a>
    </div>
  );
}
