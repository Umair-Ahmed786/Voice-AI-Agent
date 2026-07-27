'use client';

export default function VapiCallButton() {
  const VAPI_LINK =
    'https://vapi.ai?demo=true&shareKey=20aca56a-7d76-4fd4-8e23-bcf073805312&assistantId=e10db53c-d223-47f5-99d2-c758261b800a';

  return (
    <a
      href={VAPI_LINK}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        background: '#4C6B57',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 16px rgba(76, 107, 87, 0.4)',
        zIndex: 1000,
        animation: 'vapi-pulse 2s infinite',
        textDecoration: 'none',
      }}
      aria-label="Talk to patient registration assistant"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>

      <style jsx>{`
        @keyframes vapi-pulse {
          0% { box-shadow: 0 0 0 0 rgba(76, 107, 87, 0.5); }
          70% { box-shadow: 0 0 0 14px rgba(76, 107, 87, 0); }
          100% { box-shadow: 0 0 0 0 rgba(76, 107, 87, 0); }
        }
      `}</style>
    </a>
  );
}