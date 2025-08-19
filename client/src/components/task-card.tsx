import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Clock, 
  Loader, 
  CheckCircle, 
  MoreVertical, 
  Play, 
  Edit, 
  Trash2, 
  RotateCcw,
  AlertTriangle
} from "lucide-react";
import { format, isAfter, isBefore } from "date-fns";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  viewMode?: 'grid' | 'list';
}

export default function TaskCard({ task, onEdit, viewMode = 'grid' }: TaskCardProps) {
  const { toast } = useToast();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Update task status mutation
  const updateTaskMutation = useMutation({
    mutationFn: async (status: string) => {
      await apiRequest("PUT", `/api/tasks/${task.id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks", "stats"] });
      toast({
        title: "Task updated",
        description: "Task status has been updated successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete task mutation
  const deleteTaskMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/tasks/${task.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks", "stats"] });
      toast({
        title: "Task deleted",
        description: "Task has been deleted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          color: 'bg-red-100 text-red-800',
          label: 'Pending'
        };
      case 'in-progress':
        return {
          icon: Loader,
          color: 'bg-amber-100 text-amber-800',
          label: 'In Progress'
        };
      case 'done':
        return {
          icon: CheckCircle,
          color: 'bg-emerald-100 text-emerald-800',
          label: 'Completed'
        };
      default:
        return {
          icon: Clock,
          color: 'bg-gray-100 text-gray-800',
          label: status
        };
    }
  };

  const statusConfig = getStatusConfig(task.status);
  const StatusIcon = statusConfig.icon;

  const isOverdue = task.dueDate && isBefore(new Date(task.dueDate), new Date()) && task.status !== 'done';
  const isDueToday = task.dueDate && format(new Date(task.dueDate), 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

  const formatDueDate = (dueDate: string | Date) => {
    const date = typeof dueDate === 'string' ? new Date(dueDate) : dueDate;
    return format(date, 'MMM dd, yyyy');
  };

  const handleStatusChange = (newStatus: string) => {
    updateTaskMutation.mutate(newStatus);
    setIsDropdownOpen(false);
  };

  const handleEdit = () => {
    onEdit(task);
    setIsDropdownOpen(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTaskMutation.mutate();
    }
    setIsDropdownOpen(false);
  };

  if (viewMode === 'list') {
    return (
      <Card className={`transition-all duration-200 hover:shadow-md ${task.status === 'done' ? 'opacity-75' : ''}`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <h4 className={`text-lg font-semibold text-gray-900 ${task.status === 'done' ? 'line-through' : ''}`}>
                    {task.title}
                  </h4>
                  {task.description && (
                    <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                  )}
                </div>
                
                <div className="flex items-center space-x-4">
                  <Badge className={`${statusConfig.color} flex items-center space-x-1`}>
                    <StatusIcon className="w-3 h-3" />
                    <span>{statusConfig.label}</span>
                  </Badge>
                  
                  {task.dueDate && (
                    <span className={`text-xs ${isOverdue ? 'text-red-500' : isDueToday ? 'text-amber-600' : 'text-gray-500'}`}>
                      {isOverdue && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                      Due: {formatDueDate(task.dueDate)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 ml-4">
              {task.status === 'pending' && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleStatusChange('in-progress')}
                  disabled={updateTaskMutation.isPending}
                  data-testid={`button-start-task-${task.id}`}
                >
                  <Play className="w-4 h-4 mr-1" />
                  Start
                </Button>
              )}
              
              {task.status === 'in-progress' && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleStatusChange('done')}
                  disabled={updateTaskMutation.isPending}
                  className="text-emerald-600 border-emerald-600 hover:bg-emerald-50"
                  data-testid={`button-complete-task-${task.id}`}
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Complete
                </Button>
              )}

              <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" data-testid={`button-task-menu-${task.id}`}>
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleEdit} data-testid={`menu-edit-task-${task.id}`}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  {task.status === 'done' && (
                    <DropdownMenuItem 
                      onClick={() => handleStatusChange('pending')}
                      data-testid={`menu-reopen-task-${task.id}`}
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reopen
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem 
                    onClick={handleDelete}
                    className="text-red-600"
                    data-testid={`menu-delete-task-${task.id}`}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`transition-all duration-200 hover:shadow-md hover:-translate-y-1 ${task.status === 'done' ? 'opacity-75' : ''}`} data-testid={`task-card-${task.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h4 className={`text-lg font-semibold text-gray-900 mb-1 ${task.status === 'done' ? 'line-through' : ''}`}>
              {task.title}
            </h4>
            {task.description && (
              <p className="text-sm text-gray-600 line-clamp-2">{task.description}</p>
            )}
          </div>
          <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" data-testid={`button-task-menu-${task.id}`}>
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleEdit} data-testid={`menu-edit-task-${task.id}`}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </DropdownMenuItem>
              {task.status === 'done' && (
                <DropdownMenuItem 
                  onClick={() => handleStatusChange('pending')}
                  data-testid={`menu-reopen-task-${task.id}`}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reopen
                </DropdownMenuItem>
              )}
              <DropdownMenuItem 
                onClick={handleDelete}
                className="text-red-600"
                data-testid={`menu-delete-task-${task.id}`}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <Badge className={`${statusConfig.color} flex items-center space-x-1`}>
            <StatusIcon className="w-3 h-3" />
            <span>{statusConfig.label}</span>
          </Badge>
          {task.dueDate && (
            <span className={`text-xs ${isOverdue ? 'text-red-500' : isDueToday ? 'text-amber-600' : 'text-gray-500'}`}>
              {isOverdue && <AlertTriangle className="w-3 h-3 inline mr-1" />}
              Due: {formatDueDate(task.dueDate)}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex space-x-2">
            {task.status === 'pending' && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleStatusChange('in-progress')}
                disabled={updateTaskMutation.isPending}
                className="text-blue-600 border-blue-600 hover:bg-blue-50"
                data-testid={`button-start-task-${task.id}`}
              >
                <Play className="w-4 h-4 mr-1" />
                Start
              </Button>
            )}
            
            {task.status === 'in-progress' && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleStatusChange('done')}
                disabled={updateTaskMutation.isPending}
                className="text-emerald-600 border-emerald-600 hover:bg-emerald-50"
                data-testid={`button-complete-task-${task.id}`}
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Complete
              </Button>
            )}

            <Button
              size="sm"
              variant="ghost"
              onClick={handleEdit}
              className="text-gray-500 hover:text-gray-700"
              data-testid={`button-edit-task-${task.id}`}
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>
          
          <Button
            size="sm"
            variant="ghost"
            onClick={handleDelete}
            disabled={deleteTaskMutation.isPending}
            className="text-red-500 hover:text-red-700"
            data-testid={`button-delete-task-${task.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
