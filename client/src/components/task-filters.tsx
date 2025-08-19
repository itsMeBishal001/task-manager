import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SquareCheck, Search, X, Loader2 } from "lucide-react";

interface TaskFiltersProps {
  statusFilter: string;
  dueDateFilter: string;
  searchQuery: string;
  onStatusFilterChange: (value: string) => void;
  onDueDateFilterChange: (value: string) => void;
  onSearchChange: (value: string) => void;
  onClearFilters: () => void;
  onMarkAllDone: () => void;
  isMarkingAllDone: boolean;
}

export default function TaskFilters({
  statusFilter,
  dueDateFilter,
  searchQuery,
  onStatusFilterChange,
  onDueDateFilterChange,
  onSearchChange,
  onClearFilters,
  onMarkAllDone,
  isMarkingAllDone,
}: TaskFiltersProps) {
  return (
    <Card className="mb-6">
      <CardHeader className="border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-lg font-medium text-gray-900">Your Tasks</CardTitle>
          <Button
            variant="ghost"
            onClick={onMarkAllDone}
            disabled={isMarkingAllDone}
            className="mt-3 sm:mt-0 text-blue-600 hover:text-blue-700"
            data-testid="button-mark-all-done"
          >
            {isMarkingAllDone ? (
              <>
                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                Marking...
              </>
            ) : (
              <>
                <SquareCheck className="w-4 h-4 mr-1" />
                Mark All Done
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          {/* Status Filter */}
          <div className="flex-1">
            <Label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Status
            </Label>
            <Select value={statusFilter} onValueChange={onStatusFilterChange}>
              <SelectTrigger data-testid="select-status-filter">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="done">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Due Date Filter */}
          <div className="flex-1">
            <Label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Due Date
            </Label>
            <Select value={dueDateFilter} onValueChange={onDueDateFilterChange}>
              <SelectTrigger data-testid="select-date-filter">
                <SelectValue placeholder="All Dates" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Dates</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="today">Due Today</SelectItem>
                <SelectItem value="this-week">This Week</SelectItem>
                <SelectItem value="this-month">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Search */}
          <div className="flex-1">
            <Label className="block text-sm font-medium text-gray-700 mb-1">
              Search Tasks
            </Label>
            <div className="relative">
              <Input
                type="text"
                placeholder="Search by title..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
                data-testid="input-search-tasks"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          <div className="flex-shrink-0 sm:mt-6">
            <Button
              variant="outline"
              onClick={onClearFilters}
              className="w-full sm:w-auto"
              data-testid="button-clear-filters"
            >
              <X className="w-4 h-4 mr-2" />
              Clear
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
