'use client'

export default function ClickTracker({
  linkId,
  children,
}: {
  linkId: string
  children: React.ReactNode
}) {
  function handleClick() {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ linkId }),
      keepalive: true,
    }).catch(() => {})
  }

  return <div onClick={handleClick}>{children}</div>
}
