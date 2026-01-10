"use client";
import { useState } from "react";
import { X, Upload, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AddCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (caseData: any) => void;
}

export function AddCaseModal({ isOpen, onClose, onSave }: AddCaseModalProps) {
  const [formData, setFormData] = useState({
    clientName: "",
    caseType: "",
    courtName: "",
    enterDate: "",
    enterStatus: "",
    description: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Add Case</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="clientName">Client name</Label>
            <Input
              id="clientName"
              placeholder="Enter client name..."
              value={formData.clientName}
              onChange={(e) =>
                setFormData({ ...formData, clientName: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="caseType">Case type</Label>
            <Select
              value={formData.caseType}
              onValueChange={(value) =>
                setFormData({ ...formData, caseType: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Enter case type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="civil">Civil</SelectItem>
                <SelectItem value="criminal">Criminal</SelectItem>
                <SelectItem value="family">Family</SelectItem>
                <SelectItem value="corporate">Corporate</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="courtName">Court name</Label>
            <Input
              id="courtName"
              placeholder="Enter court name..."
              value={formData.courtName}
              onChange={(e) =>
                setFormData({ ...formData, courtName: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="enterDate">Enter date</Label>
            <div className="relative">
              <Input
                id="enterDate"
                type="date"
                value={formData.enterDate}
                onChange={(e) =>
                  setFormData({ ...formData, enterDate: e.target.value })
                }
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="enterStatus">Enter status</Label>
            <Select
              value={formData.enterStatus}
              onValueChange={(value) =>
                setFormData({ ...formData, enterStatus: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Write description..."
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Upload documents</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-gray-400">
              <Upload className="h-6 w-6 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">Upload documents</p>
            </div>
          </div>
          <Button
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600"
          >
            Save Case
          </Button>
        </form>
      </div>
    </div>
  );
}
