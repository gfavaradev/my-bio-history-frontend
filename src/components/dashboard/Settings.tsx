'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "next-themes";
import { Moon, Sun, Bell, Lock, Globe, Eye, Smartphone, Mail, Languages, Settings as SettingsIcon, KeyRound, ShieldCheck, BellRing, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "@/components/language-provider";
import { IconBadge, PageHeader } from "@/components/dashboard/primitives";

/* Classi condivise per le sezioni e le righe delle impostazioni */
const cardClass = "gap-0 py-0";
const cardHeaderClass = "flex flex-row items-start gap-3.5 border-b p-5 sm:p-6";
const rowClass = "flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4";
const rowTextClass = "flex min-w-0 flex-1 basis-52 items-center gap-3";
const rowDescClass = "text-sm text-muted-foreground";
const selectTriggerClass = "w-[140px] rounded-lg bg-card";
const dialogClass = "rounded-2xl bg-card shadow-(--shadow-elevated)";

export default function DashboardSettings() {
    const { theme, setTheme } = useTheme();
    const { language, setLanguage, t } = useTranslation();
    const [textSize, setTextSize] = useState("medium");
    
    // Password state
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

    // Email state
    const [newEmail, setNewEmail] = useState("");
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

    // Apply text size to document
    useEffect(() => {
        const root = document.documentElement;
        switch (textSize) {
            case "small":
                root.style.fontSize = "14px";
                break;
            case "medium":
                root.style.fontSize = "16px";
                break;
            case "large":
                root.style.fontSize = "18px";
                break;
            default:
                root.style.fontSize = "16px";
        }
    }, [textSize]);

    const handlePasswordChange = () => {
        if (newPassword !== confirmPassword) {
            toast.error(t("password_mismatch"));
            return;
        }
        // Mock API call
        toast.success(t("password_updated"));
        setIsPasswordModalOpen(false);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
    };

    const handleEmailChange = () => {
        if (!newEmail.includes("@")) {
            toast.error(t("invalid_email"));
            return;
        }
        // Mock API call
        toast.success(t("email_updated"));
        setIsEmailModalOpen(false);
        setNewEmail("");
    };

    return (
        <div className="w-full max-w-4xl space-y-6">
            <PageHeader
                icon={<SettingsIcon />}
                title={t("settings")}
                description={t("settings_desc")}
            />

            <div className="grid grid-cols-1 gap-6">
                {/* Aspetto e Tema */}
                <Card className={cardClass}>
                    <CardHeader className={cardHeaderClass}>
                        <IconBadge tone="primary">
                            <Eye />
                        </IconBadge>
                        <div className="min-w-0 space-y-1">
                            <CardTitle className="text-base">{t("appearance")}</CardTitle>
                            <CardDescription>{t("appearance_desc")}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="divide-y px-5 sm:px-6">
                        <div className={rowClass}>
                            <div className={rowTextClass}>
                                <IconBadge tone="muted" size="sm">
                                    {theme === 'dark' ? <Moon /> : <Sun />}
                                </IconBadge>
                                <div className="min-w-0 space-y-1">
                                    <Label htmlFor="dark-mode" className="font-semibold">{t("dark_mode")}</Label>
                                    <p className={rowDescClass}>{t("dark_mode_desc")}</p>
                                </div>
                            </div>
                            <Switch 
                                id="dark-mode" 
                                checked={theme === 'dark'} 
                                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                            />
                        </div>
                        <div className={rowClass}>
                            <div className={rowTextClass}>
                                <IconBadge tone="muted" size="sm">
                                    <Smartphone />
                                </IconBadge>
                                <div className="min-w-0 space-y-1">
                                    <Label htmlFor="text-size" className="font-semibold">{t("text_size")}</Label>
                                    <p className={rowDescClass}>{t("text_size_desc")}</p>
                                </div>
                            </div>
                            <Select value={textSize} onValueChange={setTextSize}>
                                <SelectTrigger id="text-size" className={selectTriggerClass}>
                                    <SelectValue placeholder="Seleziona" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="small">{t("small")}</SelectItem>
                                    <SelectItem value="medium">{t("medium")}</SelectItem>
                                    <SelectItem value="large">{t("large")}</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Notifiche */}
                <Card className={cardClass}>
                    <CardHeader className={cardHeaderClass}>
                        <IconBadge tone="warning">
                            <Bell />
                        </IconBadge>
                        <div className="min-w-0 space-y-1">
                            <CardTitle className="text-base">{t("notifications")}</CardTitle>
                            <CardDescription>{t("notif_desc")}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="divide-y px-5 sm:px-6">
                        <div className={rowClass}>
                            <div className={rowTextClass}>
                                <IconBadge tone="muted" size="sm">
                                    <BellRing />
                                </IconBadge>
                                <div className="min-w-0 space-y-1">
                                    <Label htmlFor="notif-reminders" className="font-semibold">{t("reminders")}</Label>
                                    <p className={rowDescClass}>{t("reminders_desc")}</p>
                                </div>
                            </div>
                            <Switch id="notif-reminders" defaultChecked />
                        </div>
                        <div className={rowClass}>
                            <div className={rowTextClass}>
                                <IconBadge tone="muted" size="sm">
                                    <FileText />
                                </IconBadge>
                                <div className="min-w-0 space-y-1">
                                    <Label htmlFor="notif-new-docs" className="font-semibold">{t("new_docs")}</Label>
                                    <p className={rowDescClass}>{t("new_docs_desc")}</p>
                                </div>
                            </div>
                            <Switch id="notif-new-docs" defaultChecked />
                        </div>
                    </CardContent>
                </Card>

                {/* Sicurezza */}
                <Card className={cardClass}>
                    <CardHeader className={cardHeaderClass}>
                        <IconBadge tone="destructive">
                            <Lock />
                        </IconBadge>
                        <div className="min-w-0 space-y-1">
                            <CardTitle className="text-base">{t("security")}</CardTitle>
                            <CardDescription>{t("security_desc")}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="divide-y px-5 sm:px-6">
                        <div className={rowClass}>
                            <div className={rowTextClass}>
                                <IconBadge tone="muted" size="sm">
                                    <KeyRound />
                                </IconBadge>
                                <div className="min-w-0 space-y-1">
                                    <p className="text-sm leading-none font-semibold">{t("password")}</p>
                                    <p className={rowDescClass}>{t("password_last_change")}</p>
                                </div>
                            </div>
                            <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="sm">{t("change_password")}</Button>
                                </DialogTrigger>
                                <DialogContent className={dialogClass}>
                                    <DialogHeader>
                                        <DialogTitle>{t("change_password")}</DialogTitle>
                                        <DialogDescription>
                                            Inserisci la tua password attuale e la nuova password.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="current-password">{t("current_password")}</Label>
                                            <Input 
                                                id="current-password"
                                                type="password" 
                                                value={currentPassword}
                                                onChange={(e) => setCurrentPassword(e.target.value)}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="new-password">{t("new_password")}</Label>
                                            <Input 
                                                id="new-password"
                                                type="password" 
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="confirm-password">{t("confirm_new_password")}</Label>
                                            <Input 
                                                id="confirm-password"
                                                type="password" 
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setIsPasswordModalOpen(false)}>{t("cancel")}</Button>
                                        <Button onClick={handlePasswordChange}>{t("save_changes")}</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <div className={rowClass}>
                            <div className={rowTextClass}>
                                <IconBadge tone="muted" size="sm">
                                    <Mail />
                                </IconBadge>
                                <div className="min-w-0 space-y-1">
                                    <p className="text-sm leading-none font-semibold">{t("email")}</p>
                                    <p className={rowDescClass}>{t("email_desc")}</p>
                                </div>
                            </div>
                            <Dialog open={isEmailModalOpen} onOpenChange={setIsEmailModalOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="sm">{t("change_email")}</Button>
                                </DialogTrigger>
                                <DialogContent className={dialogClass}>
                                    <DialogHeader>
                                        <DialogTitle>{t("change_email")}</DialogTitle>
                                        <DialogDescription>
                                            Inserisci il nuovo indirizzo email. Riceverai un'email di conferma.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="new-email">{t("email")}</Label>
                                            <Input 
                                                id="new-email"
                                                type="email" 
                                                placeholder="nuova@email.com"
                                                value={newEmail}
                                                onChange={(e) => setNewEmail(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setIsEmailModalOpen(false)}>{t("cancel")}</Button>
                                        <Button onClick={handleEmailChange}>{t("send_confirmation")}</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <div className={rowClass}>
                            <div className={rowTextClass}>
                                <IconBadge tone="muted" size="sm">
                                    <ShieldCheck />
                                </IconBadge>
                                <div className="min-w-0 space-y-1">
                                    <p className="text-sm leading-none font-semibold">{t("two_factor")}</p>
                                    <p className={rowDescClass}>{t("two_factor_desc")}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full border-transparent bg-info/12 px-2.5 text-info">{t("coming_soon")}</Badge>
                                <Button variant="outline" size="sm" disabled>{t("configure")}</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Lingua e Regione */}
                <Card className={cardClass}>
                    <CardHeader className={cardHeaderClass}>
                        <IconBadge tone="success">
                            <Globe />
                        </IconBadge>
                        <div className="min-w-0 space-y-1 self-center">
                            <CardTitle className="text-base">{t("language_region")}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="divide-y px-5 sm:px-6">
                        <div className={rowClass}>
                            <div className={rowTextClass}>
                                <IconBadge tone="muted" size="sm">
                                    <Languages />
                                </IconBadge>
                                <div className="min-w-0 space-y-1">
                                    <Label htmlFor="interface-language" className="font-semibold">{t("lang_interface")}</Label>
                                    <p className={rowDescClass}>{t("lang_interface_desc")}</p>
                                </div>
                            </div>
                            <Select value={language} onValueChange={(val) => setLanguage(val as any)}>
                                <SelectTrigger id="interface-language" className={selectTriggerClass}>
                                    <SelectValue placeholder="Lingua" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="it">Italiano</SelectItem>
                                    <SelectItem value="en">English</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
