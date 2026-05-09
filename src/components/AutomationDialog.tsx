import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent } from "./ui/dialog";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { AvatarSelector } from "./AvatarSelector";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSuccess: () => void;
}

export function AutomationDialog({ open, onOpenChange, onSuccess }: Props) {
  const [actionName, setActionName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [language, setLanguage] = useState("");
  const [gender, setGender] = useState("");
  const [automationName, setAutomationName] = useState("");
  const valid = actionName && avatar && language && gender && automationName;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="mb-2 text-2xl font-semibold">Trigger Automation</h2>
          <label className="mb-4 block text-sm">Action Name</label>
          <Input value={actionName} onChange={(e) => setActionName(e.target.value)} placeholder="e.g. Re-engagement Campaign" />
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Card className="p-4"><h3 className="mb-3 font-semibold">Choose Avatar</h3><AvatarSelector value={avatar} onChange={setAvatar} /></Card>
            <Card className="p-4"><h3 className="mb-3 font-semibold">Select Language</h3><Select value={language} onValueChange={setLanguage}><SelectTrigger><SelectValue placeholder="Choose language" /></SelectTrigger><SelectContent><SelectItem value="English">English</SelectItem><SelectItem value="Hindi">Hindi</SelectItem><SelectItem value="Spanish">Spanish</SelectItem><SelectItem value="French">French</SelectItem></SelectContent></Select></Card>
            <Card className="p-4"><h3 className="mb-3 font-semibold">Select Gender</h3><Select value={gender} onValueChange={setGender}><SelectTrigger><SelectValue placeholder="Choose gender" /></SelectTrigger><SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent></Select></Card>
            <Card className="p-4"><h3 className="mb-3 font-semibold">Automation Name</h3><Input value={automationName} onChange={(e) => setAutomationName(e.target.value)} placeholder="Enter automation name" /></Card>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button disabled={!valid} onClick={onSuccess}>Start Automation</Button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
