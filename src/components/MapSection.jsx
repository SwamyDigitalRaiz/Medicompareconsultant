function MapSection() {
  const address = "142 Lodge Rd, Southampton SO14 6QR, UK";
  const encodedAddress = encodeURIComponent(address);
  // Using Google Maps embed URL - Note: For production, you'll need a Google Maps API key
  // You can get one from: https://developers.google.com/maps/documentation/embed/get-api-key
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

  return (
    <section className="w-full h-[500px] md:h-[600px] relative">
      {/* Google Maps Embed */}
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={mapEmbedUrl}
        title="Go Ahead Consulting Location - Roxan Business Centre"
        className="w-full h-full"
      ></iframe>
      
      {/* Overlay Info Box */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-xl p-4 max-w-xs z-10">
        <h3 className="font-bold text-gray-900 mb-2">Roxan Business Centre</h3>
        <p className="text-sm text-gray-600 mb-3">{address}</p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-600 hover:text-teal-700 text-sm font-semibold inline-flex items-center space-x-1 transition-colors"
        >
          <span>Directions</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default MapSection;

