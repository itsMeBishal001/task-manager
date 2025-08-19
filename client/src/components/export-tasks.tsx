import { useQuery } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ExportTasks() {
  const { toast } = useToast();
  const { data: tasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const exportToCSV = () => {
    if (tasks.length === 0) {
      toast({
        title: "No Data",
        description: "No tasks to export",
        variant: "destructive",
      });
      return;
    }

    // Create CSV content
    const headers = ["Title", "Description", "Status", "Due Date", "Created At"];
    const csvContent = [
      headers.join(","),
      ...tasks.map(task => [
        `"${task.title.replace(/"/g, '""')}"`,
        `"${(task.description || '').replace(/"/g, '""')}"`,
        task.status,
        task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '',
        new Date(task.createdAt).toLocaleDateString()
      ].join(","))
    ].join("\n");

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `tasks-export-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Success",
      description: `Exported ${tasks.length} tasks to CSV`,
    });
  };

  return (
    <Button
      onClick={exportToCSV}
      variant="outline"
      size="sm"
      className="flex items-center gap-2"
    >
      <Download className="w-4 h-4" />
      Export CSV
    </Button>
  );
}