import {
    Button,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    useTheme,
} from "@yakad/ui/client";
import { Column, Row, Typography } from "@yakad/ui";
import { useSettings } from "@/context/settingsContext";
import { resetPWA } from "@/lib/resetPWA";
import { useNatiqText } from "@/i18n";

interface SettingsDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
    const { theme, setTheme } = useTheme();
    const [settings, setSettings] = useSettings();
    const text = useNatiqText();

    const updateLanguage = (language: "system" | "en" | "fa" | "ar") => {
        setSettings({ ...settings, language });
    };

    const updateTheme = (nextTheme: "system" | "light" | "dark") => {
        setTheme(nextTheme);
        setSettings({ ...settings, themeMode: nextTheme });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{text.settings}</DialogTitle>
                    <DialogDescription>
                        {text.appearance} · {text.language}
                    </DialogDescription>
                </DialogHeader>

                <Column gap="large">
                    <Column gap="small">
                        <Typography variant="title-medium">{text.appearance}</Typography>
                        <Row wrap gap="small">
                            <Button
                                variant={theme === "system" ? "filled" : "outlined"}
                                onClick={() => updateTheme("system")}
                            >
                                {text.system}
                            </Button>
                            <Button
                                variant={theme === "light" ? "filled" : "outlined"}
                                onClick={() => updateTheme("light")}
                            >
                                {text.light}
                            </Button>
                            <Button
                                variant={theme === "dark" ? "filled" : "outlined"}
                                onClick={() => updateTheme("dark")}
                            >
                                {text.dark}
                            </Button>
                        </Row>
                    </Column>

                    <Column gap="small">
                        <Typography variant="title-medium">{text.language}</Typography>
                        <Row wrap gap="small">
                            <Button
                                variant={settings.language === "system" ? "filled" : "outlined"}
                                onClick={() => updateLanguage("system")}
                            >
                                System
                            </Button>
                            <Button
                                variant={settings.language === "en" ? "filled" : "outlined"}
                                onClick={() => updateLanguage("en")}
                            >
                                English
                            </Button>
                            <Button
                                variant={settings.language === "fa" ? "filled" : "outlined"}
                                onClick={() => updateLanguage("fa")}
                            >
                                فارسی
                            </Button>
                            <Button
                                variant={settings.language === "ar" ? "filled" : "outlined"}
                                onClick={() => updateLanguage("ar")}
                            >
                                العربية
                            </Button>
                        </Row>
                    </Column>
                </Column>

                <DialogFooter>
                    <Button variant="text" onClick={() => void resetPWA()}>
                        {text.reset}
                    </Button>
                    <Button onClick={() => onOpenChange(false)}>{text.close}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
