import { ArrowRight, FileCheck2, LockKeyhole, Network, Stethoscope } from "lucide-react";
import { TagList } from "@/components/TagList";
import type { Project } from "./data";

const modules = ["Claims", "Arbitration", "TDI", "Federal IDR", "CMS"] as const;
const roles = ["Admin", "Doctor", "Nurse", "Patient"] as const;

/** Presents resume-supported healthcare work with a clearly labelled fictional UI sample. */
export function HealthcareCaseStudy({ project, relatedProject }: { project: Project; relatedProject: Project }) {
  return (
    <article className="healthcare-case">
      <header className="healthcare-case-heading">
        <div>
          <p className="eyebrow text-primary">Featured case study · Chetu, Inc.</p>
          <h3 className="display-type mt-3 max-w-3xl text-4xl leading-[1.02] sm:text-5xl">{project.name}</h3>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">{project.summary}</p>
        </div>
        <div className="healthcare-case-index" aria-hidden="true">01<span> / 02</span></div>
      </header>

      <figure className="case-demo" aria-labelledby="case-demo-caption">
        <div className="case-demo-topline"><span>Workflow overview</span><span>Illustrative sample · fictional data</span></div>
        <div className="case-demo-body">
          <aside className="case-demo-sidebar" aria-label="Illustrative application navigation">
            <div className="case-demo-brand"><span className="case-demo-brand-mark">H</span><span>Health systems</span></div>
            <p className="case-demo-nav-label">Workspace</p>
            <div className="case-demo-nav-item is-selected"><FileCheck2 aria-hidden />Claims review</div>
            <div className="case-demo-nav-item"><Network aria-hidden />Dispute workflows</div>
            <div className="case-demo-nav-item"><Stethoscope aria-hidden />Patient reports</div>
            <div className="case-demo-access"><LockKeyhole aria-hidden /><span>Role-based access</span></div>
          </aside>
          <div className="case-demo-content">
            <div className="case-demo-heading"><div><p>Claims workspace</p><h4>Review queue</h4></div><span className="case-demo-role">Care team view</span></div>
            <div className="case-demo-modules" aria-label="Healthcare modules represented">
              {modules.map((module) => <span key={module}>{module}</span>)}
            </div>
            <div className="case-demo-table" role="table" aria-label="Fictional claim review examples">
              <div className="case-demo-row case-demo-table-head" role="row"><span role="columnheader">Reference</span><span role="columnheader">Workflow</span><span role="columnheader">Status</span></div>
              <div className="case-demo-row" role="row"><span role="cell">CLM-2084</span><span role="cell">Claim review</span><span role="cell"><i />In review</span></div>
              <div className="case-demo-row" role="row"><span role="cell">CLM-2091</span><span role="cell">Remittance</span><span role="cell"><i />Ready</span></div>
            </div>
            <p className="case-demo-note">Conceptual interface only. No production screen or patient data.</p>
          </div>
        </div>
        <figcaption id="case-demo-caption">Illustrative workflow interface showing claims and remittance review</figcaption>
      </figure>

      <div className="case-architecture" aria-labelledby="case-architecture-title">
        <div className="case-architecture-intro"><p className="eyebrow text-primary">Frontend architecture</p><h4 id="case-architecture-title" className="display-type mt-2 text-3xl">The interface between people, workflows, and services</h4><p className="mt-3 text-sm leading-6 text-muted-foreground">A conceptual view of the frontend responsibilities described in my experience. It does not disclose a production system design.</p></div>
        <div className="architecture-flow">
          <div className="architecture-node architecture-users"><span className="architecture-node-label">People</span><strong>Four access levels</strong><div className="architecture-role-list">{roles.map((role) => <span key={role}>{role}</span>)}</div></div>
          <ArrowRight aria-hidden className="architecture-arrow" />
          <div className="architecture-node architecture-frontend"><span className="architecture-node-label">Frontend · React 18 + TypeScript</span><strong>Reusable workflow interfaces</strong><div className="architecture-module-list">Claims · Arbitration · TDI · Federal IDR · CMS</div><span className="architecture-node-detail">Redux Toolkit · RTK Query · Tailwind CSS</span></div>
          <ArrowRight aria-hidden className="architecture-arrow" />
          <div className="architecture-node architecture-services"><span className="architecture-node-label">Connected services</span><strong>REST and GraphQL</strong><span className="architecture-node-detail">AWS Cognito · JWT · protected routes</span></div>
        </div>
        <div className="architecture-support"><span><strong>Healthcare data workflows</strong> EDI 837 claims · EDI 835 remittance · EHR data</span><span><strong>Reporting integration</strong> FastAPI services for AI-assisted patient reports</span></div>
      </div>

      <div className="case-contributions">
        <div><p className="eyebrow text-primary">What I worked on</p><h4 className="display-type mt-2 text-3xl">Turning dense processes into usable screens</h4></div>
        <ul>
          <li><span>01</span><p>Implemented 30 UI designs as responsive interfaces, forms, dashboards, and shared components.</p></li>
          <li><span>02</span><p>Connected 10 REST and GraphQL endpoints across four modules with Axios and RTK Query.</p></li>
          <li><span>03</span><p>Applied AWS Cognito authentication, protected routes, and RBAC across admin, doctor, nurse, and patient roles.</p></li>
          <li><span>04</span><p>Integrated FastAPI-based services with patient management, data visualization, and report generation features.</p></li>
        </ul>
      </div>

      <div className="case-tech"><div><p className="eyebrow text-primary">Core stack</p><TagList label="Technologies used in the healthcare case study" items={project.technologies} /></div><div className="case-related"><p className="eyebrow text-primary">Related healthcare work</p><h4>{relatedProject.name}</h4><p>{relatedProject.summary}</p><TagList label={`Technologies used in ${relatedProject.name}`} items={relatedProject.technologies} /></div></div>
    </article>
  );
}
