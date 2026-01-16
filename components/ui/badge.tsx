export const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider bg-primary-light text-primary mb-5 ${className ?? ""}`}>
    {children}
  </span>
);