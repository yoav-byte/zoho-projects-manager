import { getProjects } from "@/lib/zoho";
import ProjectCard from "@/components/ProjectCard";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  let projects;
  let error: string | null = null;

  try {
    projects = await getProjects();
  } catch (err) {
    error = err instanceof Error ? err.message : "שגיאה לא ידועה";
    projects = [];
  }

  const activeCount = projects.filter((p) => p.status === "active").length;
  const archivedCount = projects.filter((p) => p.status === "archived").length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">Z</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Zoho Projects</h1>
        </div>
        <p className="text-gray-500 text-sm">כל הפרויקטים בארגון שלך</p>
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
          <strong>שגיאה בטעינת הפרויקטים:</strong> {error}
          <p className="mt-1 text-red-500 text-xs">
            ודא שהמשתנים ZOHO_ACCESS_TOKEN ו-ZOHO_PORTAL_ID מוגדרים נכון בקובץ .env.local
          </p>
        </div>
      )}

      {/* Stats */}
      {projects.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-gray-900">{projects.length}</div>
            <div className="text-xs text-gray-500 mt-0.5">סה"כ פרויקטים</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{activeCount}</div>
            <div className="text-xs text-gray-500 mt-0.5">פרויקטים פעילים</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-gray-400">{archivedCount}</div>
            <div className="text-xs text-gray-500 mt-0.5">פרויקטים בארכיון</div>
          </div>
        </div>
      )}

      {/* Projects grid */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        !error && (
          <div className="text-center py-20 text-gray-400">
            <div className="text-4xl mb-3">📂</div>
            <p className="text-sm">לא נמצאו פרויקטים</p>
          </div>
        )
      )}
    </div>
  );
}
