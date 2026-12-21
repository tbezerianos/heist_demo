// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /heists
// when not logged in --> to /login

import { Clock8 } from "lucide-react"

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          P<Clock8 className="logo" strokeWidth={2.75} />cket Heist
        </h1>
        <div className="font-semibold text-primary">
          Big heists. Bigger brags.
        </div>
        <p className="mt-4">
          Plan playful office heists, rally your crew and pull off the job.
          Then brag about it until someone plans a bigger one.
        </p>
      </div>
    </div>
  )
}
