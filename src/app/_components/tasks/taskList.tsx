import { closestCenter, DndContext } from "@dnd-kit/core";
import { TaskItem } from "./taskItem";
import { Todo } from "@/types/todo.types";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

type TaskListProps = {
  tasks: Todo[];
  filteredTask: Todo[];
  onEdit: (id: string, index: number) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onReorder: (newOrder: Todo[]) => void;
};

export const TaksList: React.FC<TaskListProps> = ({
  onDelete,
  onEdit,
  onToggle,
  filteredTask,
  onReorder,
}) => {
  const handleDragEnd = (event: DragEvent) => {
    const { active, over } = event;
    if (active.id === over?.id) return;

    const itemOriginalPos = filteredTask.findIndex(
      (task) => task.id === active.id
    );
    const itemNewPos = filteredTask.findIndex((task) => task.id === over?.id);
    const newOrder = arrayMove(filteredTask, itemOriginalPos, itemNewPos);
    onReorder(newOrder);
  };

  return (
    <div className="w-[90%] min-h-[400px] bg-slate-100 rounded-xl p-5">
      {filteredTask.length === 0 ? (
        <div className="text-center text-4xl mt-20">Todos is Empty ...</div>
      ) : (
        <ul className="w-full justify-between border-separate border-spacing-8  items-center">
          <div className="text-left">Task</div>

          <div className="mt-10">
            <DndContext
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={filteredTask}
                strategy={verticalListSortingStrategy}
              >
                {filteredTask.map((todo, index) => {
                  return (
                    <TaskItem
                      key={todo.id}
                      {...todo}
                      index={index}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onToggle={onToggle}
                    />
                  );
                })}
              </SortableContext>
            </DndContext>
          </div>
        </ul>
      )}
    </div>
  );
};
