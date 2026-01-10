import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, X } from "lucide-react";

interface ArrayFieldManagerProps {
  label: string;
  items: string[];
  onAdd: (item: string) => void;
  onRemove: (index: number) => void;
  placeholder?: string;
  inputValue: string;
  onInputChange: (value: string) => void;
}

export function ArrayFieldManager({
  label,
  items,
  onAdd,
  onRemove,
  placeholder,
  inputValue,
  onInputChange,
}: ArrayFieldManagerProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (inputValue.trim()) {
        onAdd(inputValue.trim());
      }
    }
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={placeholder}
          onKeyPress={handleKeyPress}
        />
        <Button
          type="button"
          onClick={() => {
            if (inputValue.trim()) {
              onAdd(inputValue.trim());
            }
          }}
          variant="outline"
          size="icon"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {items.map((item, index) => (
          <Badge key={index} variant="secondary" className="gap-1">
            {item}
            <X
              className="h-3 w-3 cursor-pointer"
              onClick={() => onRemove(index)}
            />
          </Badge>
        ))}
      </div>
    </div>
  );
}
