import { Todo } from "@/types/todo.types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { SquarePen, Trash2 } from "lucide-react";

type TaskItemProps = Todo & {
  index: number;
  onEdit: (id: string, index: number) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
};

export const TaskItem: React.FC<TaskItemProps> = ({
  done,
  id,
  task,
  index,
  onDelete,
  onEdit,
  onToggle,
}) => {
  const { listeners, transform, transition, attributes, setNodeRef } =
    useSortable({ id: id });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };
  return (
    <li ref={setNodeRef} {...attributes} style={style} key={id}>
      <div
        className={`text-left mt-1 p-4 flex items-center justify-between ${
          done
            ? "bg-gray/20 rounded-lg text-base-content/20"
            : "hover:bg-gray hover:text-gray-content rounded-lg"
        }`}
      >
        <div className="flex justify-center items-center">
          <div {...listeners} className="cursor-move mr-2">
            ⠿
          </div>
          <input
            className="mx-5"
            type="checkbox"
            id={id}
            checked={done}
            onChange={() => onToggle(id)}
          />
          <span className={done ? "line-through" : ""}>{task}</span>
        </div>
        <div className="flex items-center justify-end gap-5">
          <SquarePen
            onClick={() => onEdit(id, index)}
            className="cursor-pointer"
          />
          <Trash2 onClick={() => onDelete(id)} className="cursor-pointer" />
        </div>
      </div>
    </li>
  );
};
