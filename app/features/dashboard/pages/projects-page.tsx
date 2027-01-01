import { FloatingActionModal } from "../../../components/floating-action-modal";

export function ProjectsPage() {
    return (
        <>
            <h1 className="text-2xl font-semibold">Projects</h1>
            <FloatingActionModal
                title="Projects Form"
                buttonLabel="Create project"
            >
                <p>Projects form</p>
            </FloatingActionModal>
        </>
    );
}
