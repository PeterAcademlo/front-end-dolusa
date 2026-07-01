import { cn } from '@/utils/cn';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ title, children, className }: CardProps) => {
  return (
    <div className={cn('card bg-base-100 rounded-2xl shadow', className)}>
      {title && (
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          {children}
        </div>
      )}
      {!title && <div className="card-body">{children}</div>}
    </div>
  );
};