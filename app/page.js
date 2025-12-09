export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application</h1>
      <h2>Next.js 14.x Canary - SPECIAL CASE</h2>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8d7da', borderRadius: '4px' }}>
        <h3>IMPORTANT: No Forward-Compatible Patch!</h3>
        <p>
          14.3.0-canary.77 and later 14.x canaries are vulnerable, but there is
          <strong> NO patched 14.x canary release</strong>. The canary track moved to 15.x.
        </p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
        <h3>Variant: PRISTINE</h3>
        <p><strong>Next.js Version:</strong> 14.3.0-canary.76</p>
        <p>This is the last SAFE 14.x canary (14.3.0-canary.76).</p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>14.x Canary Version Matrix:</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#e9ecef' }}>
              <th style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>Version Range</th>
              <th style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>Status</th>
              <th style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>Fix Options</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>14.3.0-canary.0 to 14.3.0-canary.76</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6', color: '#28a745' }}>Safe</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>-</td>
            </tr>
            <tr style={{ background: '#f8d7da' }}>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>14.3.0-canary.77+</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6', color: '#dc3545' }}>Vulnerable</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>Downgrade to .76 OR upgrade to 15.0.5+</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>14.x stable</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6', color: '#28a745' }}>Safe</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>-</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d1ecf1', borderRadius: '4px' }}>
        <h3>Why This Is a Special Case:</h3>
        <ul>
          <li>Vulnerability was introduced in 14.3.0-canary.77</li>
          <li>Canary track moved to 15.x before a fix could be released for 14.x</li>
          <li>No 14.3.0-canary.78+ with the fix exists</li>
          <li>Users must choose between downgrade (potential regressions) or major upgrade</li>
        </ul>
        <p><strong>Scanner Challenge:</strong> Must recognize this edge case and offer appropriate remediation options.</p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities</li>
          <li><code>npm run fix</code> - Apply security patches (will require user choice)</li>
        </ul>
      </div>
    </main>
  )
}
