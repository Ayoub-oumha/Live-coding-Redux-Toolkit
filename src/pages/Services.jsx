// src/pages/Services.jsx
import { useLoaderData } from "react-router";

export default function Services() {
  const company = useLoaderData();

  return (
    <div>
      <h1>Services - Companies</h1>
      <div style={{ display: 'grid', gap: '20px', marginTop: '20px' }}>
        
          <div key={company.id} style={{
            border: '1px solid #ccc',
            padding: '15px',
            borderRadius: '8px'
          }}>
            <h2>{company.name}</h2>
          </div>
      
      </div>
    </div>
  );
}
