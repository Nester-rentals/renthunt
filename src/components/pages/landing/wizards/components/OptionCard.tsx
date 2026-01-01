import { cn } from '@/lib/utils';

interface OptionCardProps {
  label: string;
  selected?: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

export const OptionCard = ({ label, selected, onClick, icon }: OptionCardProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-xl border-2 p-6 transition-all hover:border-primary/50 active:scale-95",
        selected 
          ? "border-primary bg-primary/5 shadow-lg ring-2 ring-primary/20" 
          : "border-border bg-card hover:bg-accent/50"
      )}
    >
      <div className="flex items-center gap-4">
        {icon && <div className="text-2xl">{icon}</div>}
        <span className="font-semibold text-lg">{label}</span>
      </div>
    </div>
  );
};
