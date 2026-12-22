export default function HeartArt() {
  return (
    <div className="bg-[radial-gradient(ellipse_at_65%_45%,#8A1C3D,#470D23_53%,#1F0610)]">
      <svg
        viewBox="0 0 560 280"
        className="block h-auto w-full"
        role="img"
        aria-label="HeartInsights illustration with a heart and an ECG waveform"
      >
        <defs>
          <pattern id="ecg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" stroke="#F5C16C" strokeOpacity=".14" fill="none" />
          </pattern>
          <linearGradient id="ecg" x1="0" x2="560" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F6EBE6" stopOpacity=".14" />
            <stop offset=".5" stopColor="#F5C16C" />
            <stop offset="1" stopColor="#F5C16C" stopOpacity=".22" />
          </linearGradient>
          <linearGradient id="heart" x1="198" y1="55" x2="351" y2="205" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F5C16C" />
            <stop offset="1" stopColor="#E69FB5" />
          </linearGradient>
        </defs>
        <rect width="560" height="280" fill="url(#ecg-grid)" />
        <circle
          cx="280"
          cy="140"
          r="101"
          fill="none"
          stroke="#F5C16C"
          strokeOpacity=".28"
          strokeDasharray="4 7"
        />
        <circle cx="280" cy="140" r="117" fill="none" stroke="#F6EBE6" strokeOpacity=".22" />
        <path
          d="M280 204s-83-46-83-101c0-46 56-60 83-21 27-39 83-25 83 21 0 55-83 101-83 101Z"
          fill="#8A1C3D66"
          stroke="url(#heart)"
          strokeWidth="2.5"
        />
        <path
          d="M0 147h100l16-9 15 9h85l14-14 15 14h12l18-43 20 81 16-38h21l11-11 12 11h66l17-8 14 8h108"
          fill="none"
          stroke="url(#ecg)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M31 64V36h28m470 180v28h-28M31 216v28h28M529 64V36h-28"
          stroke="#F5C16C"
          strokeOpacity=".5"
          fill="none"
        />
      </svg>
    </div>
  )
}
