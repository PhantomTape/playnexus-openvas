import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function NetworkNodes() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });
  
  const nodes = Array.from({ length: 12 }).map((_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const radius = 3;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      z: (Math.random() - 0.5) * 2
    };
  });
  
  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <mesh key={i} position={[node.x, node.y, node.z]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshBasicMaterial 
            color="#00d4ff" 
            transparent 
            opacity={0.8}
          />
        </mesh>
      ))}
      {nodes.map((node, i) => {
        const nextNode = nodes[(i + 1) % nodes.length];
        return (
          <line key={`line-${i}`}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([
                  node.x, node.y, node.z,
                  nextNode.x, nextNode.y, nextNode.z
                ])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#00d4ff" transparent opacity={0.3} />
          </line>
        );
      })}
    </group>
  );
}

export const NetworkBackground: React.FC = () => {
  const [nodes, setNodes] = React.useState<Array<{ id: number; left: number; top: number; delay: number }>>([]);
  const [connections, setConnections] = React.useState<Array<{ id: number; left: number; top: number; width: number; angle: number; delay: number }>>([]);
  const [packets, setPackets] = React.useState<Array<{ id: number; left: number; top: number; delay: number }>>([]);
  
  React.useEffect(() => {
    const newNodes: Array<{ id: number; left: number; top: number; delay: number }> = [];
    for (let i = 0; i < 12; i++) {
      newNodes.push({
        id: i,
        left: 10 + Math.random() * 80,
        top: 10 + Math.random() * 80,
        delay: Math.random() * 3
      });
    }
    setNodes(newNodes);
    
    const newConnections: Array<{ id: number; left: number; top: number; width: number; angle: number; delay: number }> = [];
    for (let i = 0; i < 8; i++) {
      newConnections.push({
        id: i,
        left: Math.random() * 80,
        top: Math.random() * 80,
        width: 50 + Math.random() * 100,
        angle: Math.random() * 360,
        delay: Math.random() * 4
      });
    }
    setConnections(newConnections);
    
    const newPackets: Array<{ id: number; left: number; top: number; delay: number }> = [];
    for (let i = 0; i < 10; i++) {
      newPackets.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5
      });
    }
    setPackets(newPackets);
  }, []);
  
  return (
    <div className="network-bg">
      <div className="network-grid"></div>
      <div className="network-scanlines"></div>
      <div className="network-glitch"></div>
      
      {/* Network Nodes */}
      {nodes.map((node) => (
        <div
          key={node.id}
          className="network-node"
          style={{
            left: `${node.left}%`,
            top: `${node.top}%`,
            animationDelay: `${node.delay}s`
          }}
        />
      ))}
      
      {/* Connection Lines */}
      {connections.map((conn) => (
        <div
          key={conn.id}
          className="connection-line"
          style={{
            left: `${conn.left}%`,
            top: `${conn.top}%`,
            width: `${conn.width}px`,
            transform: `rotate(${conn.angle}deg)`,
            animationDelay: `${conn.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        />
      ))}
      
      {/* Data Packets */}
      {packets.map((packet) => (
        <div
          key={packet.id}
          className="data-packet"
          style={{
            left: `${packet.left}%`,
            top: `${packet.top}%`,
            animationDelay: `${packet.delay}s`
          }}
        />
      ))}
      
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.6} color="#00d4ff" />
        <pointLight position={[-10, -10, 10]} intensity={0.4} color="#6496ff" />
        <NetworkNodes />
      </Canvas>
    </div>
  );
};

