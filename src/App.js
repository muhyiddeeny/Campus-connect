import React, { useState, useRef, useEffect } from 'react';

// Simple styling object for a clean "Management Faculty" look
const styles = {
  container: { fontFamily: 'Arial, sans-serif', backgroundColor: '#f5f7fa', minHeight: '100vh' },
  header: { background: '#002c5f', color: 'white', padding: '20px', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
  status: { backgroundColor: '#e1f5fe', color: '#01579b', padding: '10px', textAlign: 'center', fontWeight: 'bold', fontSize: '0.9rem' },
  main: { maxWidth: '900px', margin: '20px auto', padding: '0 20px' },
  videoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' },
  videoBox: { background: '#000', borderRadius: '12px', height: '280px', position: 'relative', overflow: 'hidden', border: '4px solid #002c5f' },
  video: { width: '100%', height: '100%', objectFit: 'cover' },
  label: { position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.7)', color: 'white', padding: '4px 10px', borderRadius: '4px', fontSize: '12px' },
  controls: { textAlign: 'center', margin: '30px 0' },
  btn: { padding: '15px 40px', fontSize: '1rem', borderRadius: '50px', border: 'none', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' },
  resourceCard: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }
};

function App() {
  const [isLive, setIsLive] = useState(false);
  const [peers, setPeers] = useState(0);
  const localVideoRef = useRef(null);

  // Function to trigger the camera (The "Agile" Build)
  const toggleSession = async () => {
    if (!isLive) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
          setIsLive(true);
          setPeers(1); // Simulating a peer discovery on the local network
        }
      } catch (err) {
        alert("Camera Access Error: Ensure you are on Localhost or HTTPS for the defense.");
      }
    } else {
      window.location.reload(); // Quick reset for the demo
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={{ margin: 0 }}>FACULTY OF MANAGEMENT SCIENCE</h1>
        <p style={{ margin: '5px 0 0' }}>Offline Study Group Prototype</p>
      </header>

      <div style={styles.status}>
        ● NETWORK MODE: LOCAL LAN (No Internet Required) | {isLive ? "SESSION ACTIVE" : "IDLE"}
      </div>

      <main style={styles.main}>
        <div style={styles.videoGrid}>
          {/* User Video Feed */}
          <div style={styles.videoBox}>
            <video ref={localVideoRef} autoPlay playsInline muted style={styles.video} />
            <div style={styles.label}>HOST: YOU</div>
          </div>

          {/* Simulated Peer Feed */}
          <div style={{ ...styles.videoBox, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: '#555', textAlign: 'center' }}>
              {isLive ? <span style={{color: '#fff'}}>Student 2 Joined (Local)</span> : "Waiting for Peer..."}
            </p>
            <div style={styles.label}>PEER: NEARBY STUDENT</div>
          </div>
        </div>

        <div style={styles.controls}>
          <button 
            onClick={toggleSession} 
            style={{ ...styles.btn, backgroundColor: isLive ? '#d32f2f' : '#2e7d32', color: 'white' }}
          >
            {isLive ? "Terminate Session" : "Initiate Group Call"}
          </button>
        </div>

        <section style={styles.resourceCard}>
          <h3>📚 Offline Learning Materials</h3>
          <hr style={{ border: '0.5px solid #eee' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
            <span>Bus_Statistics_Study_Guide.pdf</span>
            <span style={{ color: '#002c5f', fontWeight: 'bold', cursor: 'pointer' }}>View Local File</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
            <span>Management_Principles_Notes.docx</span>
            <span style={{ color: '#002c5f', fontWeight: 'bold', cursor: 'pointer' }}>View Local File</span>
          </div>
        </section>
      </main>
      
      <footer style={{ textAlign: 'center', padding: '20px', color: '#888', fontSize: '0.8rem' }}>
        Project Management Defense Prototype v1.0
      </footer>
    </div>
  );
}

export default App;
