interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Avatar = ({ name, size = 'md' }: AvatarProps) => {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
  };

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={cn(
        'avatar placeholder',
        size === 'sm' && 'w-8',
        size === 'md' && 'w-10',
        size === 'lg' && 'w-12'
      )}
    >
      <div className="bg-primary text-primary-content rounded-full w-full">
        <span className={sizes[size]}>{initials}</span>
      </div>
    </div>
  );
};