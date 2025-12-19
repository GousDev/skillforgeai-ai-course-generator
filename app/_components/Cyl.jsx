import React, { useRef } from 'react';
import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Cyl = () => {
    const tex1 = useTexture('/ss1.png');
    const tex2 = useTexture('/ss2.png');
    const tex3 = useTexture('/ss3.png');

    tex1.encoding = THREE.sRGBEncoding;
    tex2.encoding = THREE.sRGBEncoding;
    tex3.encoding = THREE.sRGBEncoding;
    tex1.needsUpdate = true;
    tex2.needsUpdate = true;
    tex3.needsUpdate = true;

    const groupRef = useRef();

    // Slow rotation
    useFrame((_, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.15; // Adjust speed here
        }
    });

    const radius = 2;
    const height = 1.7;
    const radialSegments = 32;

    // Define arc size (image + gap)
    const imageArc = (Math.PI * 0.55);  // Image size
    const gapArc = (Math.PI * 0.1);     // Gap size

    return (
        <group ref={groupRef} rotation={[0, 0, 0]}>
            {/* Panel 1 */}
            <mesh>
                <cylinderGeometry args={[radius, radius, height, radialSegments, 1, true, 0, imageArc]} />
                <meshBasicMaterial map={tex1} side={THREE.DoubleSide} />
            </mesh>

            {/* Panel 2 */}
            <mesh>
                <cylinderGeometry args={[radius, radius, height, radialSegments, 1, true, imageArc + gapArc, imageArc]} />
                <meshBasicMaterial map={tex2} side={THREE.DoubleSide} />
            </mesh>

            {/* Panel 3 */}
            <mesh>
                <cylinderGeometry args={[radius, radius, height, radialSegments, 1, true, 2 * (imageArc + gapArc), imageArc]} />
                <meshBasicMaterial map={tex3} side={THREE.DoubleSide} />
            </mesh>
        </group>
    );
};

export default Cyl;
