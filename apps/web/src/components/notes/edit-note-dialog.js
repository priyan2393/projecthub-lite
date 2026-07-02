"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from " @/components/ui/dialog";
import { Button } from " @/components/ui/button";
import { Textarea } from " @/components/ui/textarea";
import { Label } from " @/components/ui/label";
import { noteSchema } from "@projecthub/validation";
import { updateNote } from " @/services/note-service";

export default function EditNoteDialog({ note, isOpen, onClose, onSuccess }) {
  const [content, setContent] = useState("");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState(null);

  useEffect(() => {
    if (note) {
      setContent(note.content || "");
      setErrors({});
      setGeneralError(null);
    }
  }, [note, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError(null);
    setIsSubmitting(true);

    const payload = {
      content,
    };

    const validation = noteSchema.safeParse(payload);
    if (!validation.success) {
      const fieldErrors = {};
      validation.error.issues.forEach((issue) => {
        const path = issue.path[0];
        if (path) {
          fieldErrors[path] = issue.message;
        }
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      await updateNote(note.id, validation.data);
      onSuccess();
      onClose();
    } catch (err) {
      setGeneralError(err.message || "Failed to update note.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="text-left">
          <DialogTitle>Edit Note</DialogTitle>
          <DialogDescription>
            Update note content parameters below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          {generalError && (
            <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-xs text-left">
              {generalError}
            </div>
          )}

          <div className="space-y-1.5 text-left">
            <Label htmlFor="edit-note-content">Note Content</Label>
            <Textarea
              id="edit-note-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className={errors.content ? "border-destructive focus-visible:ring-destructive" : ""}
              rows={4}
            />
            {errors.content && (
              <span className="text-xs font-medium text-destructive">{errors.content}</span>
            )}
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[100px]">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
