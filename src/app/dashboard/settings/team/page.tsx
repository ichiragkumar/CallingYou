"use client";

import { useState } from "react";
import { UserPlus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Dropdown } from "@/components/ui/dropdown";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { MOCK_ORG, MOCK_MEMBERS, MOCK_USER } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { VERTICAL_LABELS } from "@/lib/constants";
import type { OrgMemberRole } from "@/types";

interface PendingInvite {
  email: string;
  role: OrgMemberRole;
}

const roleBadge: Record<string, "success" | "info" | "default"> = {
  owner: "success",
  admin: "info",
  viewer: "default",
};

export default function TeamPage() {
  const { toast } = useToast();
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<OrgMemberRole>("viewer");
  const [pending, setPending] = useState<PendingInvite[]>([]);

  function sendInvite() {
    if (!inviteEmail.trim() || !inviteEmail.includes("@")) {
      toast("Please enter a valid email", "error");
      return;
    }
    setPending([...pending, { email: inviteEmail, role: inviteRole }]);
    setInviteEmail("");
    toast(`Invite sent to ${inviteEmail}`, "success");
  }

  function cancelInvite(email: string) {
    setPending(pending.filter((p) => p.email !== email));
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Team</h2>

      <Card>
        <CardHeader>
          <CardTitle>Organization</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Name</p>
              <p className="font-medium text-foreground">{MOCK_ORG.name}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Plan</p>
              <Badge variant="success">{MOCK_ORG.planTier}</Badge>
            </div>
            <div>
              <p className="text-muted-foreground">Vertical</p>
              <p className="font-medium text-foreground">{VERTICAL_LABELS[MOCK_ORG.vertical]}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Concurrency Limit</p>
              <p className="font-medium text-foreground">{MOCK_ORG.concurrencyLimit} calls</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>{MOCK_MEMBERS.length} members</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_MEMBERS.map((member) => {
                const user = member.user || (member.userId === MOCK_USER.id ? MOCK_USER : null);
                return (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar name={user?.name || "User"} size="sm" />
                        <div>
                          <p className="text-sm font-medium">{user?.name || "Unknown"}</p>
                          <p className="text-xs text-muted-foreground">{user?.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={roleBadge[member.role] || "default"}>{member.role}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(member.joinedAt)}
                    </TableCell>
                    <TableCell>
                      {member.role !== "owner" && (
                        <Dropdown
                          trigger={
                            <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted transition-colors">
                              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                            </button>
                          }
                          items={[
                            { label: "Change Role", onClick: () => toast("Role updated", "success") },
                            { label: "Remove", onClick: () => toast("Member removed", "info"), variant: "destructive" },
                          ]}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" /> Invite Team Member
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              placeholder="colleague@company.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              className="flex-1"
            />
            <Select
              options={[
                { value: "admin", label: "Admin" },
                { value: "viewer", label: "Viewer" },
              ]}
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as OrgMemberRole)}
              className="w-32"
            />
            <Button variant="primary" onClick={sendInvite}>Send Invite</Button>
          </div>
        </CardContent>
      </Card>

      {pending.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pending Invites</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {pending.map((p) => (
              <div key={p.email} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div className="flex items-center gap-3">
                  <Avatar name={p.email} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{p.email}</p>
                    <Badge variant={roleBadge[p.role] || "default"} className="mt-0.5">{p.role}</Badge>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => cancelInvite(p.email)}>Cancel</Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
