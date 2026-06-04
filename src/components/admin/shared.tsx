import { ReactNode } from "react";
import { Loader2 } from "lucide-react";

export const AdminPageHeader = ({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) => (
  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
    <div>
      <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
      {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
    </div>
    {actions && <div className="flex gap-2">{actions}</div>}
  </div>
);

export const AdminLoading = () => (
  <div className="flex items-center justify-center py-20">
    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
  </div>
);

export const AdminEmpty = ({ message }: { message: string }) => (
  <div className="rounded-md border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
    {message}
  </div>
);
