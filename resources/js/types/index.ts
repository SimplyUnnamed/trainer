export interface SharedProps {
    [key: string]: unknown;
    auth: { user: { name: string; company: string | null } | null };
}
