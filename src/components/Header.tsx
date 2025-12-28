const Header = () => {
  return (
    <header className="mb-12 opacity-0 animate-fade-in" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-display text-primary text-2xl tracking-wide">maigret</span>
      </div>
      <h1 className="font-display text-4xl lg:text-5xl xl:text-6xl font-medium text-foreground mb-4 leading-tight">
        Inspector Maigret
      </h1>
      <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
        The complete collection of novels featuring the legendary Parisian detective, 
        created by <span className="text-primary">Georges Simenon</span>. 
        75 novels and 28 short stories published between 1931 and 1972.
      </p>
    </header>
  );
};

export default Header;
