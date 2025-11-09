export type TaskProps = {
    
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
    onToggle: (id: string) => void;

};
 