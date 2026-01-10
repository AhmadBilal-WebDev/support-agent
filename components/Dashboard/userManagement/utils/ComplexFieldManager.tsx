import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X } from "lucide-react";

interface Education {
  degree: string;
  institution: string;
  year: string;
}

interface Award {
  title: string;
  description: string;
}

interface EducationFieldProps {
  education: Education[];
  onAdd: () => void;
  onUpdate: (index: number, field: string, value: string) => void;
  onRemove: (index: number) => void;
}

export function EducationField({
  education,
  onAdd,
  onUpdate,
  onRemove,
}: EducationFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Label>Education</Label>
        <Button type="button" onClick={onAdd} variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-1" />
          Add Education
        </Button>
      </div>
      <div className="space-y-3">
        {education.map((edu, index) => (
          <div key={index} className="p-4 border rounded-lg space-y-3 relative">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2"
              onClick={() => onRemove(index)}
            >
              <X className="h-4 w-4" />
            </Button>
            <Input
              value={edu.degree}
              onChange={(e) => onUpdate(index, "degree", e.target.value)}
              placeholder="Degree"
            />
            <Input
              value={edu.institution}
              onChange={(e) => onUpdate(index, "institution", e.target.value)}
              placeholder="Institution"
            />
            <Input
              value={edu.year}
              onChange={(e) => onUpdate(index, "year", e.target.value)}
              placeholder="Year"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

interface AwardFieldProps {
  awards: Award[];
  onAdd: () => void;
  onUpdate: (index: number, field: string, value: string) => void;
  onRemove: (index: number) => void;
}

export function AwardField({
  awards,
  onAdd,
  onUpdate,
  onRemove,
}: AwardFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Label>Awards</Label>
        <Button type="button" onClick={onAdd} variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-1" />
          Add Award
        </Button>
      </div>
      <div className="space-y-3">
        {awards.map((award, index) => (
          <div key={index} className="p-4 border rounded-lg space-y-3 relative">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2"
              onClick={() => onRemove(index)}
            >
              <X className="h-4 w-4" />
            </Button>
            <Input
              value={award.title}
              onChange={(e) => onUpdate(index, "title", e.target.value)}
              placeholder="Award Title"
            />
            <Textarea
              value={award.description}
              onChange={(e) => onUpdate(index, "description", e.target.value)}
              placeholder="Description"
              rows={2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
