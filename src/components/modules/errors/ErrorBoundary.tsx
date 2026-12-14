import { Component, type ErrorInfo, type ReactNode } from "react"
import { Center, Column, Typography } from "@yakad/ui"

interface Props {
    children: ReactNode
}

interface State {
    hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
    state: State = { hasError: false }

    static getDerivedStateFromError(): State {
        return { hasError: true }
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error("[ErrorBoundary] Uncaught render error:", error, info.componentStack)
    }

    render() {
        if (this.state.hasError) {
            return (
                <Center minHeight="100dvh">
                    <Column align="center" gap="small">
                        <Typography variant="h1" align="center">
                            Something went wrong
                        </Typography>
                        <Typography variant="body-large" color="secondary" align="center">
                            The app hit a configuration error. Details have been logged to the browser console.
                        </Typography>
                    </Column>
                </Center>
            )
        }

        return this.props.children
    }
}
