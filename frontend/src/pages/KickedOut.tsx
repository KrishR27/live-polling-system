export const KickedOut = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="flex flex-col items-center justify-center max-w-lg">
        
        {/* Intervue Badge */}
        <div className="flex items-center gap-2 bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-8 shadow-sm">
          <span>✨</span>
          <span>Intervue Poll</span>
        </div>
        
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-dark mb-4 text-center">
          You've been Kicked out !
        </h1>
        
        {/* Subtitle */}
        <p className="text-gray-medium text-center leading-relaxed">
          Looks like the teacher had removed you from the poll system. Please
          Try again sometime.
        </p>

      </div>
    </div>
  );
};