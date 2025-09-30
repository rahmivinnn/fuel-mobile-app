
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

export interface Agent {
  id: string;
  name: string;
  rating: number;
  distance: string;
  image: string;
  available: boolean;
  eta?: string;
}

interface AgentSelectorProps {
  agents: Agent[];
  selectedAgentId: string | null;
  onSelectAgent: (agentId: string) => void;
  isLoading?: boolean;
}

export function AgentSelector({
  agents,
  selectedAgentId,
  onSelectAgent,
  isLoading = false
}: AgentSelectorProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-3 flex items-center gap-3">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-3 w-16" />
            </div>
            <Skeleton className="h-6 w-16" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {agents.map((agent) => (
        <Card
          key={agent.id}
          className={`p-3 flex items-center gap-3 cursor-pointer transition-all ${
            selectedAgentId === agent.id
              ? "ring-2 ring-primary border-primary"
              : "hover:bg-accent/50"
          } ${!agent.available ? "opacity-60" : ""}`}
          onClick={() => agent.available && onSelectAgent(agent.id)}
        >
          <div className="h-12 w-12 rounded-full overflow-hidden bg-secondary">
            <img
              src={agent.image}
              alt={agent.name}
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/placeholder.svg";
              }}
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center">
              <span className="font-medium">{agent.name}</span>
              {!agent.available && (
                <Badge variant="outline" className="ml-2 text-xs">Unavailable</Badge>
              )}
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <div className="flex items-center mr-2">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-0.5" />
                <span>{agent.rating}</span>
              </div>
              <span className="text-xs">{agent.distance} away</span>
              {agent.eta && (
                <span className="text-xs ml-2">• {agent.eta} min ETA</span>
              )}
            </div>
          </div>
          {agent.available && (
            <Badge
              variant={selectedAgentId === agent.id ? "default" : "outline"}
              className={`${
                selectedAgentId === agent.id ? "bg-primary" : ""
              } transition-colors`}
            >
              {selectedAgentId === agent.id ? "Selected" : "Select"}
            </Badge>
          )}
        </Card>
      ))}
    </div>
  );
}
