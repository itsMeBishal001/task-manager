import { useQuery } from "@tanstack/react-query";
import { Clock, Loader, CheckCircle, List } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface TaskStats {
  pending: number;
  inProgress: number;
  completed: number;
  total: number;
}

export default function DashboardStats() {
  const { data: stats, isLoading } = useQuery<TaskStats>({
    queryKey: ["/api/tasks", "stats"],
  });

  const statCards = [
    {
      title: "Pending",
      value: stats?.pending ?? 0,
      icon: Clock,
      color: "text-red-500",
      bgColor: "bg-red-50",
      testId: "stat-pending"
    },
    {
      title: "In Progress",
      value: stats?.inProgress ?? 0,
      icon: Loader,
      color: "text-amber-500",
      bgColor: "bg-amber-50",
      testId: "stat-in-progress"
    },
    {
      title: "Completed",
      value: stats?.completed ?? 0,
      icon: CheckCircle,
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
      testId: "stat-completed"
    },
    {
      title: "Total Tasks",
      value: stats?.total ?? 0,
      icon: List,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      testId: "stat-total"
    },
  ];

  return (
    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => {
        const Icon = stat.icon;
        
        return (
          <Card key={stat.title} className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.title}
                    </dt>
                    <dd className="text-3xl font-bold text-gray-900" data-testid={stat.testId}>
                      {isLoading ? (
                        <Skeleton className="h-8 w-12" />
                      ) : (
                        stat.value
                      )}
                    </dd>
                  </dl>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
