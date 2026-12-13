import { Button } from "@yakad/ui/client";
import { Center, Column, Typography } from "@yakad/ui";
import { useNavigate } from "react-router-dom";
import { useNatiqText } from "@/i18n";

export default function NotFound() {
    const navigate = useNavigate();
    const text = useNatiqText();

    return (
        <Center minHeight="100dvh">
            <Column align="center" gap="large">
                <Typography variant="display-small" as="h1">
                    404
                </Typography>
                <Typography variant="body-large" color="secondary">
                    {text.notFound}
                </Typography>
                <Button onClick={() => navigate("/")}>{text.goHome}</Button>
            </Column>
        </Center>
    );
}
