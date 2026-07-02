"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from " @/components/ui/dialog";
import { Button } from " @/components/ui/button";
import { Input } from " @/components/ui/input";
import { Label } from " @/components/ui/label";
import { memberSchema } from "@projecthub/validation";
import { updateMember } from " @/services/member-service";

export default function EditMemberDialog({ member, isOpen, onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState(null);

  useEffect(() => {
    if (member) {
      setName(member.name || "");
      setEmail(member.email || "");
      setRole(member.role || "member");
      setErrors({});
      setGeneralError(null);
    }
  }, [member, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError(null);
    setIsSubmitting(true);

    const payload = {
      name,
      email,
      role: role || undefined,
    };

    const validation = memberSchema.safeParse(payload);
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
      await updateMember(member.id, validation.data);
      onSuccess();
      onClose();
    } catch (err) {
      setGeneralError(err.message || "Failed to update member.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="text-left">
          <DialogTitle>Edit Member</DialogTitle>
          <DialogDescription>
            Update team collaborator role or credentials parameters below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          {generalError && (
            <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-xs text-left">
              {generalError}
            </div>
          )}

          <div className="space-y-1.5 text-left">
            <Label htmlFor="edit-member-name">Full Name</Label>
            <Input
              id="edit-member-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={errors.name ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {errors.name && (
              <span className="text-xs font-medium text-destructive">{errors.name}</span>
            )}
          </div>

          <div className="space-y-1.5 text-left">
            <Label htmlFor="edit-member-email">Email Address</Label>
            <Input
              id="edit-member-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {errors.email && (
              <span className="text-xs font-medium text-destructive">{errors.email}</span>
            )}
          </div>

          <div className="space-y-1.5 text-left">
            <Label htmlFor="edit-member-role">Project Role</Label>
            <select
              id="edit-member-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="owner">Owner</option>
              <option value="member">Member</option>
              <option value="viewer">Viewer</option>
            </select>
            {errors.role && (
              <span className="text-xs font-medium text-destructive">{errors.role}</span>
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
