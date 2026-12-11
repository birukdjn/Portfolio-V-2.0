import Link from "next/link";
import { Terminal, ArrowLeft, FolderGit2 } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] bg-slate-950 text-white flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full bg-slate-900/90 border border-indigo-500/30 rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center space-x-2 px-4 py-3 bg-slate-950 border-b border-slate-800">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs font-mono text-slate-400">
            birukdjn@portfolio: ~ (404)
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-5 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-950/80 border border-indigo-500/30 text-indigo-400 mx-auto">
            <Terminal className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono text-rose-400">
              error: pathspec did not match any route (HTTP 404)
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Route Not Found
            </h1>
            <p className="text-sm text-slate-400">
              The page you requested does not exist or has moved to another branch.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/allProjects"
              className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-sm font-semibold transition-colors border border-slate-700"
            >
              <FolderGit2 className="w-4 h-4 text-indigo-400" />
              <span>View Projects</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
